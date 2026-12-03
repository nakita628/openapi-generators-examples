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

export const GoogleV1FunctionSchema = v.partial(
  v.strictObject({
    id: v.pipe(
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
      v.description('Unique nonzero id for the function.'),
    ),
    name: v.pipe(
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
      v.description(
        'Name of the function, in human-readable form if available. Index into string table',
      ),
    ),
    systemName: v.pipe(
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
      v.description(
        'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
      ),
    ),
    filename: v.pipe(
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
      v.description('Source file containing the function. Index into string table'),
    ),
    startLine: v.pipe(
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
      v.description('Line number in source file.'),
    ),
  }),
)

export type GoogleV1Function = v.InferOutput<typeof GoogleV1FunctionSchema>

export const GoogleV1LabelSchema = v.partial(
  v.strictObject({
    key: v.pipe(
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
      v.description('Index into string table'),
    ),
    str: v.pipe(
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
      v.description('At most one of the following must be present Index into string table'),
    ),
    num: v.union([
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
    numUnit: v.pipe(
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
      v.description(
        'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
      ),
    ),
  }),
)

export type GoogleV1Label = v.InferOutput<typeof GoogleV1LabelSchema>

export const GoogleV1LineSchema = v.partial(
  v.strictObject({
    functionId: v.pipe(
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
      v.description('The id of the corresponding profile.Function for this line.'),
    ),
    line: v.pipe(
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
      v.description('Line number in source code.'),
    ),
  }),
)

export type GoogleV1Line = v.InferOutput<typeof GoogleV1LineSchema>

export const GoogleV1LocationSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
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
        v.description(
          'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
        ),
      ),
      mappingId: v.pipe(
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
        v.description(
          'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
        ),
      ),
      address: v.pipe(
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
        v.description(
          'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
        ),
      ),
      line: v.pipe(
        v.array(GoogleV1LineSchema),
        v.description(
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
        ),
      ),
      isFolded: v.pipe(
        v.boolean(),
        v.description(
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
        ),
      ),
    }),
  ),
  v.description('Describes function and line table debug information.'),
)

export type GoogleV1Location = v.InferOutput<typeof GoogleV1LocationSchema>

export const GoogleV1MappingSchema = v.partial(
  v.strictObject({
    id: v.pipe(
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
      v.description('Unique nonzero id for the mapping.'),
    ),
    memoryStart: v.pipe(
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
      v.description('Address at which the binary (or DLL) is loaded into memory.'),
    ),
    memoryLimit: v.pipe(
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
      v.description('The limit of the address range occupied by this mapping.'),
    ),
    fileOffset: v.pipe(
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
      v.description('Offset in the binary that corresponds to the first mapped address.'),
    ),
    filename: v.pipe(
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
      v.description(
        'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
      ),
    ),
    buildId: v.pipe(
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
      v.description(
        'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
      ),
    ),
    hasFunctions: v.pipe(
      v.boolean(),
      v.description('The following fields indicate the resolution of symbolic info.'),
    ),
    hasFilenames: v.boolean(),
    hasLineNumbers: v.boolean(),
    hasInlineFrames: v.boolean(),
  }),
)

export type GoogleV1Mapping = v.InferOutput<typeof GoogleV1MappingSchema>

export const GoogleV1ValueTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      type: v.pipe(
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
        v.description('Index into string table.'),
      ),
      unit: v.pipe(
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
        v.description('Index into string table.'),
      ),
    }),
  ),
  v.description('ValueType describes the semantics and measurement units of a value.'),
)

export type GoogleV1ValueType = v.InferOutput<typeof GoogleV1ValueTypeSchema>

export const GoogleV1SampleSchema = v.pipe(
  v.partial(
    v.strictObject({
      locationId: v.pipe(
        v.array(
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
        ),
        v.description(
          'The ids recorded here correspond to a Profile.location.id.\n The leaf is at location_id[0].',
        ),
      ),
      value: v.pipe(
        v.array(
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
        ),
        v.description(
          'The type and unit of each value is defined by the corresponding\n entry in Profile.sample_type. All samples must have the same\n number of values, the same as the length of Profile.sample_type.\n When aggregating multiple samples into a single sample, the\n result has a list of values that is the element-wise sum of the\n lists of the originals.',
        ),
      ),
      label: v.pipe(
        v.array(GoogleV1LabelSchema),
        v.description(
          'label includes additional context for this sample. It can include\n things like a thread id, allocation size, etc',
        ),
      ),
    }),
  ),
  v.description(
    'Each Sample records values encountered in some program\n context. The program context is typically a stack trace, perhaps\n augmented with auxiliary information like the thread-id, some\n indicator of a higher level request being handled etc.',
  ),
)

export type GoogleV1Sample = v.InferOutput<typeof GoogleV1SampleSchema>

export const GoogleV1ProfileSchema = v.partial(
  v.strictObject({
    sampleType: v.pipe(
      v.array(GoogleV1ValueTypeSchema),
      v.description(
        'A description of the samples associated with each Sample.value.\n For a cpu profile this might be:\n   [["cpu","nanoseconds"]] or [["wall","seconds"]] or [["syscall","count"]]\n For a heap profile, this might be:\n   [["allocations","count"], ["space","bytes"]],\n If one of the values represents the number of events represented\n by the sample, by convention it should be at index 0 and use\n sample_type.unit == "count".',
      ),
    ),
    sample: v.pipe(
      v.array(GoogleV1SampleSchema),
      v.description('The set of samples recorded in this profile.'),
    ),
    mapping: v.pipe(
      v.array(GoogleV1MappingSchema),
      v.description(
        'Mapping from address ranges to the image/binary/library mapped\n into that address range.  mapping[0] will be the main binary.',
      ),
    ),
    location: v.pipe(v.array(GoogleV1LocationSchema), v.description('Useful program location')),
    function: v.pipe(
      v.array(GoogleV1FunctionSchema),
      v.description('Functions referenced by locations'),
    ),
    stringTable: v.pipe(
      v.array(v.string()),
      v.description(
        'A common table for strings referenced by various messages.\n string_table[0] must always be "".',
      ),
    ),
    dropFrames: v.pipe(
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
      v.description(
        'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
      ),
    ),
    keepFrames: v.pipe(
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
      v.description(
        'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
      ),
    ),
    timeNanos: v.pipe(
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
      v.description('Time of collection (UTC) represented as nanoseconds past the epoch.'),
    ),
    durationNanos: v.pipe(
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
      v.description('Duration of the profile, if a duration makes sense.'),
    ),
    periodType: v.pipe(
      GoogleV1ValueTypeSchema,
      v.description(
        'The kind of events between sampled ocurrences.\n e.g [ "cpu","cycles" ] or [ "heap","bytes" ]',
      ),
    ),
    period: v.pipe(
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
      v.description('The number of events between sampled occurrences.'),
    ),
    comment: v.pipe(
      v.array(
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
      ),
      v.description('Freeform text associated to the profile. Indices into string table.'),
    ),
    defaultSampleType: v.pipe(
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
      v.description(
        'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
      ),
    ),
  }),
)

export type GoogleV1Profile = v.InferOutput<typeof GoogleV1ProfileSchema>

export const QuerierV1AnalyzeQueryRequestSchema = v.partial(
  v.strictObject({
    start: v.union([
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
    end: v.union([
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
    query: v.string(),
  }),
)

export type QuerierV1AnalyzeQueryRequest = v.InferOutput<typeof QuerierV1AnalyzeQueryRequestSchema>

export const QuerierV1QueryScopeSchema = v.partial(
  v.strictObject({
    componentType: v.pipe(
      v.string(),
      v.description('a descriptive high level name of the component processing one part'),
    ),
    componentCount: v.pipe(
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
      v.description(
        'of the query (e.g., "short term storage") how many components of this type will process',
      ),
    ),
    blockCount: v.union([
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
    seriesCount: v.union([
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
    profileCount: v.union([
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
    sampleCount: v.union([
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
    indexBytes: v.union([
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
    profileBytes: v.union([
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
    symbolBytes: v.union([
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
  }),
)

export type QuerierV1QueryScope = v.InferOutput<typeof QuerierV1QueryScopeSchema>

export const QuerierV1QueryImpactSchema = v.partial(
  v.strictObject({
    totalBytesInTimeRange: v.union([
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
    totalQueriedSeries: v.union([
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
    deduplicationNeeded: v.boolean(),
  }),
)

export type QuerierV1QueryImpact = v.InferOutput<typeof QuerierV1QueryImpactSchema>

export const QuerierV1AnalyzeQueryResponseSchema = v.partial(
  v.strictObject({
    queryScopes: v.pipe(
      v.array(QuerierV1QueryScopeSchema),
      v.description('detailed view of what the query will require'),
    ),
    queryImpact: v.pipe(
      QuerierV1QueryImpactSchema,
      v.description('summary of the query impact / performance'),
    ),
  }),
)

export type QuerierV1AnalyzeQueryResponse = v.InferOutput<
  typeof QuerierV1AnalyzeQueryResponseSchema
>

export const QuerierV1AnomalyTimeSeriesRequestSchema = v.partial(
  v.strictObject({
    groupBy: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['pod']] }))),
      v.description(
        'Labels used to group matching profiles into series.\n If empty, all matching profiles are aggregated into a single series.',
      ),
      v.metadata({ examples: [['pod']] }),
    ),
    step: v.pipe(
      v.number(),
      v.description(
        'Query resolution step width in seconds. Must be at least 0.001 (1 ms).\n Unset or zero is invalid; there is no default.',
      ),
    ),
    limit: v.pipe(
      v.nullable(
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
      ),
      v.description(
        'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
      ),
    ),
  }),
)

export type QuerierV1AnomalyTimeSeriesRequest = v.InferOutput<
  typeof QuerierV1AnomalyTimeSeriesRequestSchema
>

export const QuerierV1AnomalyTypeSchema = v.picklist([
  'ANOMALY_TYPE_UNSPECIFIED',
  'ANOMALY_TYPE_STACKTRACE',
  'ANOMALY_TYPE_TIME_SERIES',
])

export type QuerierV1AnomalyType = v.InferOutput<typeof QuerierV1AnomalyTypeSchema>

export const QuerierV1AsyncQueryTypeSchema = v.picklist([
  'ASYNC_QUERY_TYPE_DISABLED',
  'ASYNC_QUERY_TYPE_FORCE',
])

export type QuerierV1AsyncQueryType = v.InferOutput<typeof QuerierV1AsyncQueryTypeSchema>

export const QuerierV1AsyncQueryRequestSchema = v.partial(
  v.strictObject({
    requestId: v.pipe(v.string(), v.description('If set, this is a polling request.')),
    type: v.pipe(QuerierV1AsyncQueryTypeSchema, v.description('Sets the kind of async query.')),
  }),
)

export type QuerierV1AsyncQueryRequest = v.InferOutput<typeof QuerierV1AsyncQueryRequestSchema>

export const QuerierV1AsyncQueryStatusSchema = v.picklist([
  'ASYNC_QUERY_STATUS_UNKNOWN',
  'ASYNC_QUERY_STATUS_IN_PROGRESS',
  'ASYNC_QUERY_STATUS_SUCCESS',
  'ASYNC_QUERY_STATUS_FAILURE',
])

export type QuerierV1AsyncQueryStatus = v.InferOutput<typeof QuerierV1AsyncQueryStatusSchema>

export const QuerierV1AsyncQueryResponseSchema = v.partial(
  v.strictObject({
    requestId: v.pipe(v.string(), v.description('Id of the async query.')),
    status: v.pipe(
      QuerierV1AsyncQueryStatusSchema,
      v.description('Status of the query: unknown, in_progress, success, failed'),
    ),
    errorMessage: v.pipe(v.string(), v.description('Populated on FAILURE.')),
  }),
)

export type QuerierV1AsyncQueryResponse = v.InferOutput<typeof QuerierV1AsyncQueryResponseSchema>

export const QuerierV1ProfileFormatSchema = v.picklist([
  'PROFILE_FORMAT_UNSPECIFIED',
  'PROFILE_FORMAT_FLAMEGRAPH',
  'PROFILE_FORMAT_TREE',
  'PROFILE_FORMAT_DOT',
  'PROFILE_FORMAT_PPROF',
])

export type QuerierV1ProfileFormat = v.InferOutput<typeof QuerierV1ProfileFormatSchema>

export const TypesV1LocationSchema = v.partial(v.strictObject({ name: v.string() }))

export type TypesV1Location = v.InferOutput<typeof TypesV1LocationSchema>

export const TypesV1GoPGOSchema = v.partial(
  v.strictObject({
    keepLocations: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specifies the number of leaf locations to keep.'),
    ),
    aggregateCallees: v.pipe(
      v.boolean(),
      v.description(
        'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      ),
    ),
  }),
)

export type TypesV1GoPGO = v.InferOutput<typeof TypesV1GoPGOSchema>

export const TypesV1StackTraceSelectorSchema = v.pipe(
  v.partial(
    v.strictObject({
      callSite: v.pipe(
        v.array(TypesV1LocationSchema),
        v.description(
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
        ),
      ),
      goPgo: v.pipe(
        TypesV1GoPGOSchema,
        v.description(
          'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
        ),
      ),
    }),
  ),
  v.description('StackTraceSelector is used for filtering stack traces by locations.'),
)

export type TypesV1StackTraceSelector = v.InferOutput<typeof TypesV1StackTraceSelectorSchema>

export const QuerierV1SelectMergeStacktracesRequestSchema = v.partial(
  v.strictObject({
    profileTypeID: v.pipe(
      v.string(),
      v.description(
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      ),
      v.metadata({ examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'] }),
    ),
    labelSelector: v.pipe(
      v.string(),
      v.description('Label selector string'),
      v.metadata({ examples: ['{namespace="my-namespace"}'] }),
    ),
    start: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
    maxNodes: v.pipe(
      v.nullable(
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
      ),
      v.description(
        "Limit the nodes returned to only show the node with the max_node's biggest\n total",
      ),
    ),
    format: v.pipe(
      QuerierV1ProfileFormatSchema,
      v.description(
        'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
      ),
    ),
    stackTraceSelector: v.pipe(
      v.nullable(TypesV1StackTraceSelectorSchema),
      v.description('Select stack traces that match the provided selector.'),
    ),
    profileIdSelector: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] })),
      ),
      v.description('List of Profile UUIDs to query'),
      v.metadata({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }),
    ),
    async: v.pipe(
      v.nullable(QuerierV1AsyncQueryRequestSchema),
      v.description('(experimental) Used for making and polling async queries.'),
    ),
    traceIdSelector: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['7c9e66797425440de944be07fc1f90ae']] }))),
      v.description('List of trace IDs (32 hex characters, 128-bit) to filter samples by.'),
      v.metadata({ examples: [['7c9e66797425440de944be07fc1f90ae']] }),
    ),
    spanSelector: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] })),
      ),
      v.description('List of span IDs (16 hex characters, 64-bit) to filter samples by.'),
      v.metadata({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }),
    ),
  }),
)

export type QuerierV1SelectMergeStacktracesRequest = v.InferOutput<
  typeof QuerierV1SelectMergeStacktracesRequestSchema
>

export const QuerierV1DiffRequestSchema = v.partial(
  v.strictObject({
    left: v.pipe(
      QuerierV1SelectMergeStacktracesRequestSchema,
      v.description('The format of each request is ignored; diff queries always compare trees.'),
    ),
    right: QuerierV1SelectMergeStacktracesRequestSchema,
  }),
)

export type QuerierV1DiffRequest = v.InferOutput<typeof QuerierV1DiffRequestSchema>

export const QuerierV1LevelSchema = v.partial(
  v.strictObject({
    values: v.array(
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
    ),
  }),
)

export type QuerierV1Level = v.InferOutput<typeof QuerierV1LevelSchema>

export const QuerierV1FlameGraphDiffSchema = v.partial(
  v.strictObject({
    names: v.array(v.string()),
    levels: v.array(QuerierV1LevelSchema),
    total: v.union([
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
    maxSelf: v.union([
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
    leftTicks: v.union([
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
    rightTicks: v.union([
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
  }),
)

export type QuerierV1FlameGraphDiff = v.InferOutput<typeof QuerierV1FlameGraphDiffSchema>

export const QuerierV1DiffResponseSchema = v.partial(
  v.strictObject({ flamegraph: QuerierV1FlameGraphDiffSchema }),
)

export type QuerierV1DiffResponse = v.InferOutput<typeof QuerierV1DiffResponseSchema>

export const QuerierV1FlameGraphSchema = v.partial(
  v.strictObject({
    names: v.array(v.string()),
    levels: v.array(QuerierV1LevelSchema),
    total: v.union([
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
    maxSelf: v.union([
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
  }),
)

export type QuerierV1FlameGraph = v.InferOutput<typeof QuerierV1FlameGraphSchema>

export const QuerierV1HeatmapQueryTypeSchema = v.picklist([
  'HEATMAP_QUERY_TYPE_UNSPECIFIED',
  'HEATMAP_QUERY_TYPE_INDIVIDUAL',
  'HEATMAP_QUERY_TYPE_SPAN',
])

export type QuerierV1HeatmapQueryType = v.InferOutput<typeof QuerierV1HeatmapQueryTypeSchema>

export const QuerierV1PprofProfileSchema = v.pipe(
  v.partial(v.strictObject({ profile: GoogleV1ProfileSchema })),
  v.description('PprofProfile contains pprof output and related response metadata.'),
)

export type QuerierV1PprofProfile = v.InferOutput<typeof QuerierV1PprofProfileSchema>

export const QuerierV1ProfileTypesRequestSchema = v.partial(
  v.strictObject({
    start: v.pipe(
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
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
      v.metadata({ examples: ['1676289600000'] }),
    ),
  }),
)

export type QuerierV1ProfileTypesRequest = v.InferOutput<typeof QuerierV1ProfileTypesRequestSchema>

export const TypesV1ProfileTypeSchema = v.partial(
  v.strictObject({
    ID: v.string(),
    name: v.string(),
    sampleType: v.string(),
    sampleUnit: v.string(),
    periodType: v.string(),
    periodUnit: v.string(),
  }),
)

export type TypesV1ProfileType = v.InferOutput<typeof TypesV1ProfileTypeSchema>

export const QuerierV1ProfileTypesResponseSchema = v.partial(
  v.strictObject({ profileTypes: v.array(TypesV1ProfileTypeSchema) }),
)

export type QuerierV1ProfileTypesResponse = v.InferOutput<
  typeof QuerierV1ProfileTypesResponseSchema
>

export const QuerierV1QueryAnomaliesRequestSchema = v.partial(
  v.strictObject({
    profileTypeID: v.pipe(
      v.string(),
      v.description(
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      ),
      v.metadata({ examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'] }),
    ),
    labelSelector: v.pipe(
      v.string(),
      v.description('Label selector string'),
      v.metadata({ examples: ['{namespace="my-namespace"}'] }),
    ),
    start: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
    anomalyTypes: v.pipe(
      v.array(QuerierV1AnomalyTypeSchema),
      v.description('Which anomaly sources to consult.'),
    ),
    timeSeries: v.pipe(
      v.nullable(QuerierV1AnomalyTimeSeriesRequestSchema),
      v.description(
        'Required when ANOMALY_TYPE_TIME_SERIES is requested; there is no default step.\n Ignored when ANOMALY_TYPE_TIME_SERIES is not requested.',
      ),
    ),
  }),
)

export type QuerierV1QueryAnomaliesRequest = v.InferOutput<
  typeof QuerierV1QueryAnomaliesRequestSchema
>

export const TypesV1LabelPairSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Label name'),
      v.metadata({ examples: ['service_name'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('Label value'),
      v.metadata({ examples: ['my_service'] }),
    ),
  }),
)

export type TypesV1LabelPair = v.InferOutput<typeof TypesV1LabelPairSchema>

export const QuerierV1StacktraceAnomalySchema = v.partial(
  v.strictObject({
    profileId: v.pipe(v.string(), v.description('Profile ID (UUID).')),
    timestamp: v.pipe(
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
      v.description("Milliseconds since epoch: the profile's own timestamp."),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    labels: v.pipe(
      v.array(TypesV1LabelPairSchema),
      v.description(
        "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      ),
    ),
    score: v.pipe(v.number(), v.description("The anomaly source's score for this profile.")),
  }),
)

export type QuerierV1StacktraceAnomaly = v.InferOutput<typeof QuerierV1StacktraceAnomalySchema>

export const QuerierV1TimeSeriesAnomalyTypeSchema = v.picklist([
  'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
  'TIME_SERIES_ANOMALY_TYPE_SPIKE',
  'TIME_SERIES_ANOMALY_TYPE_DROP',
  'TIME_SERIES_ANOMALY_TYPE_INCREASE',
  'TIME_SERIES_ANOMALY_TYPE_DECREASE',
])

export type QuerierV1TimeSeriesAnomalyType = v.InferOutput<
  typeof QuerierV1TimeSeriesAnomalyTypeSchema
>

export const QuerierV1TimeSeriesAnomalySchema = v.partial(
  v.strictObject({
    type: QuerierV1TimeSeriesAnomalyTypeSchema,
    labels: v.array(TypesV1LabelPairSchema),
    timestampStart: v.pipe(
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
      v.description('Milliseconds since epoch.'),
    ),
    timestampEnd: v.pipe(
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
      v.description('Milliseconds since epoch.'),
    ),
    timestampPeak: v.pipe(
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
      v.description('Milliseconds since epoch.'),
    ),
    baseline: v.number(),
    peakValue: v.number(),
    relativeChange: v.number(),
    score: v.pipe(
      v.number(),
      v.description('Statistical anomaly score relative to pre-event baseline variability.'),
    ),
    priorityScore: v.pipe(
      v.number(),
      v.description(
        'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
      ),
    ),
  }),
)

export type QuerierV1TimeSeriesAnomaly = v.InferOutput<typeof QuerierV1TimeSeriesAnomalySchema>

export const QuerierV1QueryAnomaliesResponseSchema = v.partial(
  v.strictObject({
    stacktraceAnomalies: v.pipe(
      v.array(QuerierV1StacktraceAnomalySchema),
      v.description(
        'Profiles flagged by the stacktrace anomaly source and confirmed present for the given\n label selector and time range. Populated when ANOMALY_TYPE_STACKTRACE is requested.',
      ),
    ),
    timeSeriesAnomalies: v.pipe(
      v.array(QuerierV1TimeSeriesAnomalySchema),
      v.description(
        'Detected time-series changes, populated when ANOMALY_TYPE_TIME_SERIES is requested.',
      ),
    ),
  }),
)

export type QuerierV1QueryAnomaliesResponse = v.InferOutput<
  typeof QuerierV1QueryAnomaliesResponseSchema
>

export const TypesV1ExemplarTypeSchema = v.picklist([
  'EXEMPLAR_TYPE_UNSPECIFIED',
  'EXEMPLAR_TYPE_NONE',
  'EXEMPLAR_TYPE_INDIVIDUAL',
  'EXEMPLAR_TYPE_SPAN',
])

export type TypesV1ExemplarType = v.InferOutput<typeof TypesV1ExemplarTypeSchema>

export const QuerierV1SelectHeatmapRequestSchema = v.partial(
  v.strictObject({
    profileTypeID: v.pipe(
      v.string(),
      v.description(
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      ),
      v.metadata({ examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'] }),
    ),
    labelSelector: v.pipe(
      v.string(),
      v.description('Label selector string'),
      v.metadata({ examples: ['{namespace="my-namespace"}'] }),
    ),
    start: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
    step: v.pipe(v.number(), v.description('Query resolution step width in seconds')),
    groupBy: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['pod']] }))),
      v.description('Group by labels'),
      v.metadata({ examples: [['pod']] }),
    ),
    queryType: v.pipe(
      QuerierV1HeatmapQueryTypeSchema,
      v.description('Query type: individual profiles or span profiles'),
      v.metadata({ examples: ['HEATMAP_QUERY_TYPE_SPAN'] }),
    ),
    exemplarType: v.pipe(
      TypesV1ExemplarTypeSchema,
      v.description(
        'Type of exemplars to include in the response. Needs to matching query_type or be NONE',
      ),
      v.metadata({ examples: ['EXEMPLAR_TYPE_SPAN'] }),
    ),
    limit: v.pipe(
      v.nullable(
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
      ),
      v.description('Select the top N series by total value.'),
    ),
  }),
)

export type QuerierV1SelectHeatmapRequest = v.InferOutput<
  typeof QuerierV1SelectHeatmapRequestSchema
>

export const TypesV1ExemplarSchema = v.pipe(
  v.partial(
    v.strictObject({
      timestamp: v.pipe(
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
        v.description('Milliseconds since epoch when the profile was captured.'),
        v.metadata({ examples: ['1730000023000'] }),
      ),
      profileId: v.pipe(
        v.string(),
        v.description('Unique identifier for the profile (UUID).'),
        v.metadata({ examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'] }),
      ),
      spanId: v.pipe(
        v.string(),
        v.description('Span ID if this profile was split by span during ingestion.'),
        v.metadata({ examples: ['00f067aa0ba902b7'] }),
      ),
      value: v.pipe(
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
        v.description(
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        ),
        v.metadata({ examples: ['2450000000'] }),
      ),
      labels: v.pipe(
        v.array(TypesV1LabelPairSchema),
        v.description(
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
        ),
      ),
      traceId: v.pipe(
        v.string(),
        v.description(
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
        ),
        v.metadata({ examples: ['4bf92f3577b34da6a3ce929d0e0e4736'] }),
      ),
    }),
  ),
  v.description(
    'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  ),
)

export type TypesV1Exemplar = v.InferOutput<typeof TypesV1ExemplarSchema>

export const TypesV1HeatmapSlotSchema = v.partial(
  v.strictObject({
    timestamp: v.pipe(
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
      v.description(
        'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
      ),
    ),
    yMin: v.pipe(v.array(v.number()), v.description('Minimum y value')),
    counts: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('How many matches'),
    ),
    exemplars: v.pipe(v.array(TypesV1ExemplarSchema), v.description('Provide exemplars')),
  }),
)

export type TypesV1HeatmapSlot = v.InferOutput<typeof TypesV1HeatmapSlotSchema>

export const TypesV1HeatmapSeriesSchema = v.partial(
  v.strictObject({
    labels: v.array(TypesV1LabelPairSchema),
    slots: v.array(TypesV1HeatmapSlotSchema),
  }),
)

export type TypesV1HeatmapSeries = v.InferOutput<typeof TypesV1HeatmapSeriesSchema>

export const QuerierV1SelectHeatmapResponseSchema = v.partial(
  v.strictObject({ series: v.array(TypesV1HeatmapSeriesSchema) }),
)

export type QuerierV1SelectHeatmapResponse = v.InferOutput<
  typeof QuerierV1SelectHeatmapResponseSchema
>

export const QuerierV1SelectMergeProfileRequestSchema = v.partial(
  v.strictObject({
    profileTypeID: v.pipe(
      v.string(),
      v.description(
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      ),
      v.metadata({ examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'] }),
    ),
    labelSelector: v.pipe(
      v.string(),
      v.description('Label selector string'),
      v.metadata({ examples: ['{namespace="my-namespace"}'] }),
    ),
    start: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
    maxNodes: v.pipe(
      v.nullable(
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
      ),
      v.description(
        "Limit the nodes returned to only show the node with the max_node's biggest\n total",
      ),
    ),
    stackTraceSelector: v.pipe(
      v.nullable(TypesV1StackTraceSelectorSchema),
      v.description('Select stack traces that match the provided selector.'),
    ),
    profileIdSelector: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] })),
      ),
      v.description('List of Profile UUIDs to query'),
      v.metadata({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }),
    ),
    traceIdSelector: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['7c9e66797425440de944be07fc1f90ae']] }))),
      v.description('List of trace IDs (32 hex characters, 128-bit) to filter samples by.'),
      v.metadata({ examples: [['7c9e66797425440de944be07fc1f90ae']] }),
    ),
  }),
)

export type QuerierV1SelectMergeProfileRequest = v.InferOutput<
  typeof QuerierV1SelectMergeProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileRequestSchema = v.partial(
  v.strictObject({
    profileTypeID: v.pipe(
      v.string(),
      v.description(
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      ),
      v.metadata({ examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'] }),
    ),
    labelSelector: v.pipe(
      v.string(),
      v.description('Label selector string'),
      v.metadata({ examples: ['{namespace="my-namespace"}'] }),
    ),
    spanSelector: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] })),
      ),
      v.description('List of Span IDs to query'),
      v.metadata({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }),
    ),
    start: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
    maxNodes: v.pipe(
      v.nullable(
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
      ),
      v.description(
        "Limit the nodes returned to only show the node with the max_node's biggest\n total",
      ),
    ),
    format: v.pipe(
      QuerierV1ProfileFormatSchema,
      v.description(
        'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
      ),
    ),
  }),
)

export type QuerierV1SelectMergeSpanProfileRequest = v.InferOutput<
  typeof QuerierV1SelectMergeSpanProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileResponseSchema = v.partial(
  v.strictObject({
    flamegraph: QuerierV1FlameGraphSchema,
    tree: v.pipe(v.string(), v.description('Pyroscope tree bytes.')),
  }),
)

export type QuerierV1SelectMergeSpanProfileResponse = v.InferOutput<
  typeof QuerierV1SelectMergeSpanProfileResponseSchema
>

export const QuerierV1SelectMergeStacktracesResponseSchema = v.partial(
  v.strictObject({
    flamegraph: QuerierV1FlameGraphSchema,
    tree: v.pipe(v.string(), v.description('Pyroscope tree bytes.')),
    dot: v.pipe(v.string(), v.description('DOT graph representation.')),
    async: v.pipe(
      v.nullable(QuerierV1AsyncQueryResponseSchema),
      v.description('(experimental) Used for responding to async queries.'),
    ),
    pprof: v.pipe(QuerierV1PprofProfileSchema, v.description('Profile in pprof format.')),
  }),
)

export type QuerierV1SelectMergeStacktracesResponse = v.InferOutput<
  typeof QuerierV1SelectMergeStacktracesResponseSchema
>

export const TypesV1TimeSeriesAggregationTypeSchema = v.picklist([
  'TIME_SERIES_AGGREGATION_TYPE_SUM',
  'TIME_SERIES_AGGREGATION_TYPE_AVERAGE',
])

export type TypesV1TimeSeriesAggregationType = v.InferOutput<
  typeof TypesV1TimeSeriesAggregationTypeSchema
>

export const QuerierV1SelectSeriesRequestSchema = v.partial(
  v.strictObject({
    profileTypeID: v.pipe(
      v.string(),
      v.description(
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      ),
      v.metadata({ examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'] }),
    ),
    labelSelector: v.pipe(
      v.string(),
      v.description('Label selector string'),
      v.metadata({ examples: ['{namespace="my-namespace"}'] }),
    ),
    start: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
    groupBy: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['pod']] }))),
      v.metadata({ examples: [['pod']] }),
    ),
    step: v.number(),
    aggregation: v.pipe(
      v.nullable(TypesV1TimeSeriesAggregationTypeSchema),
      v.description('Query resolution step width in seconds'),
    ),
    stackTraceSelector: v.pipe(
      v.nullable(TypesV1StackTraceSelectorSchema),
      v.description('Select stack traces that match the provided selector.'),
    ),
    limit: v.pipe(
      v.nullable(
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
      ),
      v.description('Select the top N series by total value.'),
    ),
    exemplarType: v.pipe(
      TypesV1ExemplarTypeSchema,
      v.description('Type of exemplars to include in the response.'),
    ),
  }),
)

export type QuerierV1SelectSeriesRequest = v.InferOutput<typeof QuerierV1SelectSeriesRequestSchema>

export const TypesV1ProfileAnnotationSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(v.string(), v.description('Annotation key [hidden]')),
      value: v.pipe(v.string(), v.description('Annotation value [hidden]')),
    }),
  ),
  v.description(
    "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  ),
)

export type TypesV1ProfileAnnotation = v.InferOutput<typeof TypesV1ProfileAnnotationSchema>

export const TypesV1PointSchema = v.partial(
  v.strictObject({
    value: v.number(),
    timestamp: v.pipe(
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
      v.description('Milliseconds unix timestamp'),
    ),
    annotations: v.array(TypesV1ProfileAnnotationSchema),
    exemplars: v.pipe(
      v.array(TypesV1ExemplarSchema),
      v.description(
        'Exemplars are samples of individual profiles that contributed to this aggregated point',
      ),
    ),
  }),
)

export type TypesV1Point = v.InferOutput<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = v.partial(
  v.strictObject({ labels: v.array(TypesV1LabelPairSchema), points: v.array(TypesV1PointSchema) }),
)

export type TypesV1Series = v.InferOutput<typeof TypesV1SeriesSchema>

export const QuerierV1SelectSeriesResponseSchema = v.partial(
  v.strictObject({ series: v.array(TypesV1SeriesSchema) }),
)

export type QuerierV1SelectSeriesResponse = v.InferOutput<
  typeof QuerierV1SelectSeriesResponseSchema
>

export const QuerierV1SeriesRequestSchema = v.partial(
  v.strictObject({
    matchers: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['{namespace="my-namespace"}']] }))),
      v.description('List of label selector to apply to the result.'),
      v.metadata({ examples: [['{namespace="my-namespace"}']] }),
    ),
    labelNames: v.pipe(
      v.array(v.string()),
      v.description(
        'List of label_names to request. If empty will return all label names in the\n result.',
      ),
    ),
    start: v.pipe(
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
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('queried.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
  }),
)

export type QuerierV1SeriesRequest = v.InferOutput<typeof QuerierV1SeriesRequestSchema>

export const TypesV1LabelsSchema = v.partial(
  v.strictObject({
    labels: v.pipe(
      v.array(TypesV1LabelPairSchema),
      v.description('LabelPair is the key value pairs to identify the corresponding profile'),
    ),
  }),
)

export type TypesV1Labels = v.InferOutput<typeof TypesV1LabelsSchema>

export const QuerierV1SeriesResponseSchema = v.partial(
  v.strictObject({ labelsSet: v.array(TypesV1LabelsSchema) }),
)

export type QuerierV1SeriesResponse = v.InferOutput<typeof QuerierV1SeriesResponseSchema>

export const TypesV1GetProfileStatsRequestSchema = v.partial(v.strictObject({}))

export type TypesV1GetProfileStatsRequest = v.InferOutput<
  typeof TypesV1GetProfileStatsRequestSchema
>

export const TypesV1GetProfileStatsResponseSchema = v.partial(
  v.strictObject({
    dataIngested: v.pipe(
      v.boolean(),
      v.description('Whether we received any data at any time in the past.'),
    ),
    oldestProfileTime: v.pipe(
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
      v.description('Milliseconds since epoch.'),
    ),
    newestProfileTime: v.pipe(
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
      v.description('Milliseconds since epoch.'),
    ),
  }),
)

export type TypesV1GetProfileStatsResponse = v.InferOutput<
  typeof TypesV1GetProfileStatsResponseSchema
>

export const TypesV1LabelNamesRequestSchema = v.partial(
  v.strictObject({
    matchers: v.pipe(v.array(v.string()), v.description('List of Label selectors')),
    start: v.pipe(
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
      v.description('Query from this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Query to this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
  }),
)

export type TypesV1LabelNamesRequest = v.InferOutput<typeof TypesV1LabelNamesRequestSchema>

export const TypesV1LabelNamesResponseSchema = v.partial(
  v.strictObject({ names: v.array(v.string()) }),
)

export type TypesV1LabelNamesResponse = v.InferOutput<typeof TypesV1LabelNamesResponseSchema>

export const TypesV1LabelValuesRequestSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Name of the label'),
      v.metadata({ examples: ['service_name'] }),
    ),
    matchers: v.pipe(v.array(v.string()), v.description('List of Label selectors')),
    start: v.pipe(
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
      v.description('Query from this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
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
      v.description('Query to this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
  }),
)

export type TypesV1LabelValuesRequest = v.InferOutput<typeof TypesV1LabelValuesRequestSchema>

export const TypesV1LabelValuesResponseSchema = v.partial(
  v.strictObject({ names: v.array(v.string()) }),
)

export type TypesV1LabelValuesResponse = v.InferOutput<typeof TypesV1LabelValuesResponseSchema>

export const postQuerierV1QuerierServiceAnalyzeQueryHandler = defineHandler({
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
  json: QuerierV1AnalyzeQueryRequestSchema,
  response: QuerierV1AnalyzeQueryResponseSchema,
})

export const postQuerierV1QuerierServiceDiffHandler = defineHandler({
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
  json: QuerierV1DiffRequestSchema,
  response: QuerierV1DiffResponseSchema,
})

export const postQuerierV1QuerierServiceGetProfileStatsHandler = defineHandler({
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
  json: TypesV1GetProfileStatsRequestSchema,
  response: TypesV1GetProfileStatsResponseSchema,
})

export const postQuerierV1QuerierServiceLabelNamesHandler = defineHandler({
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
  json: TypesV1LabelNamesRequestSchema,
  response: TypesV1LabelNamesResponseSchema,
})

export const postQuerierV1QuerierServiceLabelValuesHandler = defineHandler({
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
  json: TypesV1LabelValuesRequestSchema,
  response: TypesV1LabelValuesResponseSchema,
})

export const postQuerierV1QuerierServiceProfileTypesHandler = defineHandler({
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
  json: QuerierV1ProfileTypesRequestSchema,
  response: QuerierV1ProfileTypesResponseSchema,
})

export const postQuerierV1QuerierServiceQueryAnomaliesHandler = defineHandler({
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
  json: QuerierV1QueryAnomaliesRequestSchema,
  response: QuerierV1QueryAnomaliesResponseSchema,
})

export const postQuerierV1QuerierServiceSelectHeatmapHandler = defineHandler({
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
  json: QuerierV1SelectHeatmapRequestSchema,
  response: QuerierV1SelectHeatmapResponseSchema,
})

export const postQuerierV1QuerierServiceSelectMergeProfileHandler = defineHandler({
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
  json: QuerierV1SelectMergeProfileRequestSchema,
  response: GoogleV1ProfileSchema,
})

export const postQuerierV1QuerierServiceSelectMergeSpanProfileHandler = defineHandler({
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
  json: QuerierV1SelectMergeSpanProfileRequestSchema,
  response: QuerierV1SelectMergeSpanProfileResponseSchema,
})

export const postQuerierV1QuerierServiceSelectMergeStacktracesHandler = defineHandler({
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
  json: QuerierV1SelectMergeStacktracesRequestSchema,
  response: QuerierV1SelectMergeStacktracesResponseSchema,
})

export const postQuerierV1QuerierServiceSelectSeriesHandler = defineHandler({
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
  json: QuerierV1SelectSeriesRequestSchema,
  response: QuerierV1SelectSeriesResponseSchema,
})

export const postQuerierV1QuerierServiceSeriesHandler = defineHandler({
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
  json: QuerierV1SeriesRequestSchema,
  response: QuerierV1SeriesResponseSchema,
})
