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

export const GoogleV1FunctionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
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
      ]).annotate({ description: 'Unique nonzero id for the function.' }),
    ),
    name: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Name of the function, in human-readable form if available. Index into string table',
      }),
    ),
    systemName: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
      }),
    ),
    filename: Schema.optionalKey(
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
      ]).annotate({ description: 'Source file containing the function. Index into string table' }),
    ),
    startLine: Schema.optionalKey(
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
      ]).annotate({ description: 'Line number in source file.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'systemName', 'filename', 'startLine'].includes(key),
    ),
  ),
)

export type GoogleV1Function = Schema.Schema.Type<typeof GoogleV1FunctionSchema>

export const GoogleV1LabelSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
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
      ]).annotate({ description: 'Index into string table' }),
    ),
    str: Schema.optionalKey(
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
      ]).annotate({
        description: 'At most one of the following must be present Index into string table',
      }),
    ),
    num: Schema.optionalKey(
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
      ]),
    ),
    numUnit: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['key', 'str', 'num', 'numUnit'].includes(key)),
  ),
)

export type GoogleV1Label = Schema.Schema.Type<typeof GoogleV1LabelSchema>

export const GoogleV1LineSchema = Schema.StructWithRest(
  Schema.Struct({
    functionId: Schema.optionalKey(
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
      ]).annotate({ description: 'The id of the corresponding profile.Function for this line.' }),
    ),
    line: Schema.optionalKey(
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
      ]).annotate({ description: 'Line number in source code.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['functionId', 'line'].includes(key)),
  ),
)

export type GoogleV1Line = Schema.Schema.Type<typeof GoogleV1LineSchema>

export const GoogleV1LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
      }),
    ),
    mappingId: Schema.optionalKey(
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
      ]).annotate({
        description:
          'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
      }),
    ),
    address: Schema.optionalKey(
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
      ]).annotate({
        description:
          'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
      }),
    ),
    line: Schema.optionalKey(
      Schema.Array(GoogleV1LineSchema).annotate({
        description:
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
      }),
    ),
    isFolded: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'mappingId', 'address', 'line', 'isFolded'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Describes function and line table debug information.' })

export type GoogleV1Location = Schema.Schema.Type<typeof GoogleV1LocationSchema>

export const GoogleV1MappingSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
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
      ]).annotate({ description: 'Unique nonzero id for the mapping.' }),
    ),
    memoryStart: Schema.optionalKey(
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
      ]).annotate({ description: 'Address at which the binary (or DLL) is loaded into memory.' }),
    ),
    memoryLimit: Schema.optionalKey(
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
      ]).annotate({ description: 'The limit of the address range occupied by this mapping.' }),
    ),
    fileOffset: Schema.optionalKey(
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
      ]).annotate({
        description: 'Offset in the binary that corresponds to the first mapped address.',
      }),
    ),
    filename: Schema.optionalKey(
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
      ]).annotate({
        description:
          'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
      }),
    ),
    buildId: Schema.optionalKey(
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
      ]).annotate({
        description:
          'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
      }),
    ),
    hasFunctions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'The following fields indicate the resolution of symbolic info.',
      }),
    ),
    hasFilenames: Schema.optionalKey(Schema.Boolean),
    hasLineNumbers: Schema.optionalKey(Schema.Boolean),
    hasInlineFrames: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'memoryStart',
        'memoryLimit',
        'fileOffset',
        'filename',
        'buildId',
        'hasFunctions',
        'hasFilenames',
        'hasLineNumbers',
        'hasInlineFrames',
      ].includes(key),
    ),
  ),
)

export type GoogleV1Mapping = Schema.Schema.Type<typeof GoogleV1MappingSchema>

export const GoogleV1ValueTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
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
      ]).annotate({ description: 'Index into string table.' }),
    ),
    unit: Schema.optionalKey(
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
      ]).annotate({ description: 'Index into string table.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'unit'].includes(key))),
  )
  .annotate({ description: 'ValueType describes the semantics and measurement units of a value.' })

export type GoogleV1ValueType = Schema.Schema.Type<typeof GoogleV1ValueTypeSchema>

export const GoogleV1SampleSchema = Schema.StructWithRest(
  Schema.Struct({
    locationId: Schema.optionalKey(
      Schema.Array(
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
        ]),
      ).annotate({
        description:
          'The ids recorded here correspond to a Profile.location.id.\n The leaf is at location_id[0].',
      }),
    ),
    value: Schema.optionalKey(
      Schema.Array(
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
        ]),
      ).annotate({
        description:
          'The type and unit of each value is defined by the corresponding\n entry in Profile.sample_type. All samples must have the same\n number of values, the same as the length of Profile.sample_type.\n When aggregating multiple samples into a single sample, the\n result has a list of values that is the element-wise sum of the\n lists of the originals.',
      }),
    ),
    label: Schema.optionalKey(
      Schema.Array(GoogleV1LabelSchema).annotate({
        description:
          'label includes additional context for this sample. It can include\n things like a thread id, allocation size, etc',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['locationId', 'value', 'label'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Each Sample records values encountered in some program\n context. The program context is typically a stack trace, perhaps\n augmented with auxiliary information like the thread-id, some\n indicator of a higher level request being handled etc.',
  })

export type GoogleV1Sample = Schema.Schema.Type<typeof GoogleV1SampleSchema>

export const GoogleV1ProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    sampleType: Schema.optionalKey(
      Schema.Array(GoogleV1ValueTypeSchema).annotate({
        description:
          'A description of the samples associated with each Sample.value.\n For a cpu profile this might be:\n   [["cpu","nanoseconds"]] or [["wall","seconds"]] or [["syscall","count"]]\n For a heap profile, this might be:\n   [["allocations","count"], ["space","bytes"]],\n If one of the values represents the number of events represented\n by the sample, by convention it should be at index 0 and use\n sample_type.unit == "count".',
      }),
    ),
    sample: Schema.optionalKey(
      Schema.Array(GoogleV1SampleSchema).annotate({
        description: 'The set of samples recorded in this profile.',
      }),
    ),
    mapping: Schema.optionalKey(
      Schema.Array(GoogleV1MappingSchema).annotate({
        description:
          'Mapping from address ranges to the image/binary/library mapped\n into that address range.  mapping[0] will be the main binary.',
      }),
    ),
    location: Schema.optionalKey(
      Schema.Array(GoogleV1LocationSchema).annotate({ description: 'Useful program location' }),
    ),
    function: Schema.optionalKey(
      Schema.Array(GoogleV1FunctionSchema).annotate({
        description: 'Functions referenced by locations',
      }),
    ),
    stringTable: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A common table for strings referenced by various messages.\n string_table[0] must always be "".',
      }),
    ),
    dropFrames: Schema.optionalKey(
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
      ]).annotate({
        description:
          'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
      }),
    ),
    keepFrames: Schema.optionalKey(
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
      ]).annotate({
        description:
          'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
      }),
    ),
    timeNanos: Schema.optionalKey(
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
      ]).annotate({
        description: 'Time of collection (UTC) represented as nanoseconds past the epoch.',
      }),
    ),
    durationNanos: Schema.optionalKey(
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
      ]).annotate({ description: 'Duration of the profile, if a duration makes sense.' }),
    ),
    periodType: Schema.optionalKey(
      GoogleV1ValueTypeSchema.annotate({
        description:
          'The kind of events between sampled ocurrences.\n e.g [ "cpu","cycles" ] or [ "heap","bytes" ]',
      }),
    ),
    period: Schema.optionalKey(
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
      ]).annotate({ description: 'The number of events between sampled occurrences.' }),
    ),
    comment: Schema.optionalKey(
      Schema.Array(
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
        ]),
      ).annotate({
        description: 'Freeform text associated to the profile. Indices into string table.',
      }),
    ),
    defaultSampleType: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sampleType',
        'sample',
        'mapping',
        'location',
        'function',
        'stringTable',
        'dropFrames',
        'keepFrames',
        'timeNanos',
        'durationNanos',
        'periodType',
        'period',
        'comment',
        'defaultSampleType',
      ].includes(key),
    ),
  ),
)

export type GoogleV1Profile = Schema.Schema.Type<typeof GoogleV1ProfileSchema>

export const QuerierV1AnalyzeQueryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    start: Schema.optionalKey(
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
      ]),
    ),
    end: Schema.optionalKey(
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
      ]),
    ),
    query: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['start', 'end', 'query'].includes(key)),
  ),
)

export type QuerierV1AnalyzeQueryRequest = Schema.Schema.Type<
  typeof QuerierV1AnalyzeQueryRequestSchema
>

export const QuerierV1QueryScopeSchema = Schema.StructWithRest(
  Schema.Struct({
    componentType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'a descriptive high level name of the component processing one part',
      }),
    ),
    componentCount: Schema.optionalKey(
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
      ]).annotate({
        description:
          'of the query (e.g., "short term storage") how many components of this type will process',
      }),
    ),
    blockCount: Schema.optionalKey(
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
      ]),
    ),
    seriesCount: Schema.optionalKey(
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
      ]),
    ),
    profileCount: Schema.optionalKey(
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
      ]),
    ),
    sampleCount: Schema.optionalKey(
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
      ]),
    ),
    indexBytes: Schema.optionalKey(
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
      ]),
    ),
    profileBytes: Schema.optionalKey(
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
      ]),
    ),
    symbolBytes: Schema.optionalKey(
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
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'componentType',
        'componentCount',
        'blockCount',
        'seriesCount',
        'profileCount',
        'sampleCount',
        'indexBytes',
        'profileBytes',
        'symbolBytes',
      ].includes(key),
    ),
  ),
)

export type QuerierV1QueryScope = Schema.Schema.Type<typeof QuerierV1QueryScopeSchema>

export const QuerierV1QueryImpactSchema = Schema.StructWithRest(
  Schema.Struct({
    totalBytesInTimeRange: Schema.optionalKey(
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
      ]),
    ),
    totalQueriedSeries: Schema.optionalKey(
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
      ]),
    ),
    deduplicationNeeded: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['totalBytesInTimeRange', 'totalQueriedSeries', 'deduplicationNeeded'].includes(key),
    ),
  ),
)

export type QuerierV1QueryImpact = Schema.Schema.Type<typeof QuerierV1QueryImpactSchema>

export const QuerierV1AnalyzeQueryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    queryScopes: Schema.optionalKey(
      Schema.Array(QuerierV1QueryScopeSchema).annotate({
        description: 'detailed view of what the query will require',
      }),
    ),
    queryImpact: Schema.optionalKey(
      QuerierV1QueryImpactSchema.annotate({
        description: 'summary of the query impact / performance',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['queryScopes', 'queryImpact'].includes(key)),
  ),
)

export type QuerierV1AnalyzeQueryResponse = Schema.Schema.Type<
  typeof QuerierV1AnalyzeQueryResponseSchema
>

export const QuerierV1AnomalyTimeSeriesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    groupBy: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['pod']] })).annotate({
        description:
          'Labels used to group matching profiles into series.\n If empty, all matching profiles are aggregated into a single series.',
        jsonSchemaExamples: [['pod']],
      }),
    ),
    step: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Query resolution step width in seconds. Must be at least 0.001 (1 ms).\n Unset or zero is invalid; there is no default.',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.NullOr(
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
        ]),
      ).annotate({
        description:
          'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['groupBy', 'step', 'limit'].includes(key)),
  ),
)

export type QuerierV1AnomalyTimeSeriesRequest = Schema.Schema.Type<
  typeof QuerierV1AnomalyTimeSeriesRequestSchema
>

export const QuerierV1AnomalyTypeSchema = Schema.Literals([
  'ANOMALY_TYPE_UNSPECIFIED',
  'ANOMALY_TYPE_STACKTRACE',
  'ANOMALY_TYPE_TIME_SERIES',
])

export type QuerierV1AnomalyType = Schema.Schema.Type<typeof QuerierV1AnomalyTypeSchema>

export const QuerierV1AsyncQueryTypeSchema = Schema.Literals([
  'ASYNC_QUERY_TYPE_DISABLED',
  'ASYNC_QUERY_TYPE_FORCE',
])

export type QuerierV1AsyncQueryType = Schema.Schema.Type<typeof QuerierV1AsyncQueryTypeSchema>

export const QuerierV1AsyncQueryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'If set, this is a polling request.' }),
    ),
    type: Schema.optionalKey(
      QuerierV1AsyncQueryTypeSchema.annotate({ description: 'Sets the kind of async query.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['requestId', 'type'].includes(key)),
  ),
)

export type QuerierV1AsyncQueryRequest = Schema.Schema.Type<typeof QuerierV1AsyncQueryRequestSchema>

export const QuerierV1AsyncQueryStatusSchema = Schema.Literals([
  'ASYNC_QUERY_STATUS_UNKNOWN',
  'ASYNC_QUERY_STATUS_IN_PROGRESS',
  'ASYNC_QUERY_STATUS_SUCCESS',
  'ASYNC_QUERY_STATUS_FAILURE',
])

export type QuerierV1AsyncQueryStatus = Schema.Schema.Type<typeof QuerierV1AsyncQueryStatusSchema>

export const QuerierV1AsyncQueryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the async query.' }),
    ),
    status: Schema.optionalKey(
      QuerierV1AsyncQueryStatusSchema.annotate({
        description: 'Status of the query: unknown, in_progress, success, failed',
      }),
    ),
    errorMessage: Schema.optionalKey(
      Schema.String.annotate({ description: 'Populated on FAILURE.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['requestId', 'status', 'errorMessage'].includes(key)),
  ),
)

export type QuerierV1AsyncQueryResponse = Schema.Schema.Type<
  typeof QuerierV1AsyncQueryResponseSchema
>

export const QuerierV1ProfileFormatSchema = Schema.Literals([
  'PROFILE_FORMAT_UNSPECIFIED',
  'PROFILE_FORMAT_FLAMEGRAPH',
  'PROFILE_FORMAT_TREE',
  'PROFILE_FORMAT_DOT',
  'PROFILE_FORMAT_PPROF',
])

export type QuerierV1ProfileFormat = Schema.Schema.Type<typeof QuerierV1ProfileFormatSchema>

export const TypesV1LocationSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type TypesV1Location = Schema.Schema.Type<typeof TypesV1LocationSchema>

export const TypesV1GoPGOSchema = Schema.StructWithRest(
  Schema.Struct({
    keepLocations: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Specifies the number of leaf locations to keep.',
      }),
    ),
    aggregateCallees: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['keepLocations', 'aggregateCallees'].includes(key)),
  ),
)

export type TypesV1GoPGO = Schema.Schema.Type<typeof TypesV1GoPGOSchema>

export const TypesV1StackTraceSelectorSchema = Schema.StructWithRest(
  Schema.Struct({
    callSite: Schema.optionalKey(
      Schema.Array(TypesV1LocationSchema).annotate({
        description:
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
      }),
    ),
    goPgo: Schema.optionalKey(
      TypesV1GoPGOSchema.annotate({
        description:
          'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['callSite', 'goPgo'].includes(key)),
    ),
  )
  .annotate({ description: 'StackTraceSelector is used for filtering stack traces by locations.' })

export type TypesV1StackTraceSelector = Schema.Schema.Type<typeof TypesV1StackTraceSelectorSchema>

export const QuerierV1SelectMergeStacktracesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypeID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        jsonSchemaExamples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Label selector string',
        jsonSchemaExamples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
    maxNodes: Schema.optionalKey(
      Schema.NullOr(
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
        ]),
      ).annotate({
        description:
          "Limit the nodes returned to only show the node with the max_node's biggest\n total",
      }),
    ),
    format: Schema.optionalKey(
      QuerierV1ProfileFormatSchema.annotate({
        description:
          'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
      }),
    ),
    stackTraceSelector: Schema.optionalKey(
      Schema.NullOr(TypesV1StackTraceSelectorSchema).annotate({
        description: 'Select stack traces that match the provided selector.',
      }),
    ),
    profileIdSelector: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }),
      ).annotate({
        description: 'List of Profile UUIDs to query',
        jsonSchemaExamples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
      }),
    ),
    async: Schema.optionalKey(
      Schema.NullOr(QuerierV1AsyncQueryRequestSchema).annotate({
        description: '(experimental) Used for making and polling async queries.',
      }),
    ),
    traceIdSelector: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['7c9e66797425440de944be07fc1f90ae']] }),
      ).annotate({
        description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
        jsonSchemaExamples: [['7c9e66797425440de944be07fc1f90ae']],
      }),
    ),
    spanSelector: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }),
      ).annotate({
        description: 'List of span IDs (16 hex characters, 64-bit) to filter samples by.',
        jsonSchemaExamples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'profileTypeID',
        'labelSelector',
        'start',
        'end',
        'maxNodes',
        'format',
        'stackTraceSelector',
        'profileIdSelector',
        'async',
        'traceIdSelector',
        'spanSelector',
      ].includes(key),
    ),
  ),
)

export type QuerierV1SelectMergeStacktracesRequest = Schema.Schema.Type<
  typeof QuerierV1SelectMergeStacktracesRequestSchema
>

export const QuerierV1DiffRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    left: Schema.optionalKey(
      QuerierV1SelectMergeStacktracesRequestSchema.annotate({
        description: 'The format of each request is ignored; diff queries always compare trees.',
      }),
    ),
    right: Schema.optionalKey(QuerierV1SelectMergeStacktracesRequestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['left', 'right'].includes(key))),
)

export type QuerierV1DiffRequest = Schema.Schema.Type<typeof QuerierV1DiffRequestSchema>

export const QuerierV1LevelSchema = Schema.StructWithRest(
  Schema.Struct({
    values: Schema.optionalKey(
      Schema.Array(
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
        ]),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['values'].includes(key))))

export type QuerierV1Level = Schema.Schema.Type<typeof QuerierV1LevelSchema>

export const QuerierV1FlameGraphDiffSchema = Schema.StructWithRest(
  Schema.Struct({
    names: Schema.optionalKey(Schema.Array(Schema.String)),
    levels: Schema.optionalKey(Schema.Array(QuerierV1LevelSchema)),
    total: Schema.optionalKey(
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
      ]),
    ),
    maxSelf: Schema.optionalKey(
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
      ]),
    ),
    leftTicks: Schema.optionalKey(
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
      ]),
    ),
    rightTicks: Schema.optionalKey(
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
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['names', 'levels', 'total', 'maxSelf', 'leftTicks', 'rightTicks'].includes(key),
    ),
  ),
)

export type QuerierV1FlameGraphDiff = Schema.Schema.Type<typeof QuerierV1FlameGraphDiffSchema>

export const QuerierV1DiffResponseSchema = Schema.StructWithRest(
  Schema.Struct({ flamegraph: Schema.optionalKey(QuerierV1FlameGraphDiffSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['flamegraph'].includes(key))),
)

export type QuerierV1DiffResponse = Schema.Schema.Type<typeof QuerierV1DiffResponseSchema>

export const QuerierV1FlameGraphSchema = Schema.StructWithRest(
  Schema.Struct({
    names: Schema.optionalKey(Schema.Array(Schema.String)),
    levels: Schema.optionalKey(Schema.Array(QuerierV1LevelSchema)),
    total: Schema.optionalKey(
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
      ]),
    ),
    maxSelf: Schema.optionalKey(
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
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['names', 'levels', 'total', 'maxSelf'].includes(key)),
  ),
)

export type QuerierV1FlameGraph = Schema.Schema.Type<typeof QuerierV1FlameGraphSchema>

export const QuerierV1HeatmapQueryTypeSchema = Schema.Literals([
  'HEATMAP_QUERY_TYPE_UNSPECIFIED',
  'HEATMAP_QUERY_TYPE_INDIVIDUAL',
  'HEATMAP_QUERY_TYPE_SPAN',
])

export type QuerierV1HeatmapQueryType = Schema.Schema.Type<typeof QuerierV1HeatmapQueryTypeSchema>

export const QuerierV1PprofProfileSchema = Schema.StructWithRest(
  Schema.Struct({ profile: Schema.optionalKey(GoogleV1ProfileSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['profile'].includes(key))))
  .annotate({ description: 'PprofProfile contains pprof output and related response metadata.' })

export type QuerierV1PprofProfile = Schema.Schema.Type<typeof QuerierV1PprofProfileSchema>

export const QuerierV1ProfileTypesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    start: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['start', 'end'].includes(key))),
)

export type QuerierV1ProfileTypesRequest = Schema.Schema.Type<
  typeof QuerierV1ProfileTypesRequestSchema
>

export const TypesV1ProfileTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    sampleType: Schema.optionalKey(Schema.String),
    sampleUnit: Schema.optionalKey(Schema.String),
    periodType: Schema.optionalKey(Schema.String),
    periodUnit: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ID', 'name', 'sampleType', 'sampleUnit', 'periodType', 'periodUnit'].includes(key),
    ),
  ),
)

export type TypesV1ProfileType = Schema.Schema.Type<typeof TypesV1ProfileTypeSchema>

export const QuerierV1ProfileTypesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ profileTypes: Schema.optionalKey(Schema.Array(TypesV1ProfileTypeSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileTypes'].includes(key))),
)

export type QuerierV1ProfileTypesResponse = Schema.Schema.Type<
  typeof QuerierV1ProfileTypesResponseSchema
>

export const QuerierV1QueryAnomaliesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypeID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        jsonSchemaExamples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Label selector string',
        jsonSchemaExamples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
    anomalyTypes: Schema.optionalKey(
      Schema.Array(QuerierV1AnomalyTypeSchema).annotate({
        description: 'Which anomaly sources to consult.',
      }),
    ),
    timeSeries: Schema.optionalKey(
      Schema.NullOr(QuerierV1AnomalyTimeSeriesRequestSchema).annotate({
        description:
          'Required when ANOMALY_TYPE_TIME_SERIES is requested; there is no default step.\n Ignored when ANOMALY_TYPE_TIME_SERIES is not requested.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['profileTypeID', 'labelSelector', 'start', 'end', 'anomalyTypes', 'timeSeries'].includes(
        key,
      ),
    ),
  ),
)

export type QuerierV1QueryAnomaliesRequest = Schema.Schema.Type<
  typeof QuerierV1QueryAnomaliesRequestSchema
>

export const TypesV1LabelPairSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Label name', jsonSchemaExamples: ['service_name'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Label value', jsonSchemaExamples: ['my_service'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type TypesV1LabelPair = Schema.Schema.Type<typeof TypesV1LabelPairSchema>

export const QuerierV1StacktraceAnomalySchema = Schema.StructWithRest(
  Schema.Struct({
    profileId: Schema.optionalKey(Schema.String.annotate({ description: 'Profile ID (UUID).' })),
    timestamp: Schema.optionalKey(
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
      ]).annotate({
        description: "Milliseconds since epoch: the profile's own timestamp.",
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      }),
    ),
    score: Schema.optionalKey(
      Schema.Number.annotate({ description: "The anomaly source's score for this profile." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['profileId', 'timestamp', 'labels', 'score'].includes(key)),
  ),
)

export type QuerierV1StacktraceAnomaly = Schema.Schema.Type<typeof QuerierV1StacktraceAnomalySchema>

export const QuerierV1TimeSeriesAnomalyTypeSchema = Schema.Literals([
  'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
  'TIME_SERIES_ANOMALY_TYPE_SPIKE',
  'TIME_SERIES_ANOMALY_TYPE_DROP',
  'TIME_SERIES_ANOMALY_TYPE_INCREASE',
  'TIME_SERIES_ANOMALY_TYPE_DECREASE',
])

export type QuerierV1TimeSeriesAnomalyType = Schema.Schema.Type<
  typeof QuerierV1TimeSeriesAnomalyTypeSchema
>

export const QuerierV1TimeSeriesAnomalySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(QuerierV1TimeSeriesAnomalyTypeSchema),
    labels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
    timestampStart: Schema.optionalKey(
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
    timestampEnd: Schema.optionalKey(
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
    timestampPeak: Schema.optionalKey(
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
    baseline: Schema.optionalKey(Schema.Number),
    peakValue: Schema.optionalKey(Schema.Number),
    relativeChange: Schema.optionalKey(Schema.Number),
    score: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Statistical anomaly score relative to pre-event baseline variability.',
      }),
    ),
    priorityScore: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'type',
        'labels',
        'timestampStart',
        'timestampEnd',
        'timestampPeak',
        'baseline',
        'peakValue',
        'relativeChange',
        'score',
        'priorityScore',
      ].includes(key),
    ),
  ),
)

export type QuerierV1TimeSeriesAnomaly = Schema.Schema.Type<typeof QuerierV1TimeSeriesAnomalySchema>

export const QuerierV1QueryAnomaliesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    stacktraceAnomalies: Schema.optionalKey(
      Schema.Array(QuerierV1StacktraceAnomalySchema).annotate({
        description:
          'Profiles flagged by the stacktrace anomaly source and confirmed present for the given\n label selector and time range. Populated when ANOMALY_TYPE_STACKTRACE is requested.',
      }),
    ),
    timeSeriesAnomalies: Schema.optionalKey(
      Schema.Array(QuerierV1TimeSeriesAnomalySchema).annotate({
        description:
          'Detected time-series changes, populated when ANOMALY_TYPE_TIME_SERIES is requested.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['stacktraceAnomalies', 'timeSeriesAnomalies'].includes(key)),
  ),
)

export type QuerierV1QueryAnomaliesResponse = Schema.Schema.Type<
  typeof QuerierV1QueryAnomaliesResponseSchema
>

export const TypesV1ExemplarTypeSchema = Schema.Literals([
  'EXEMPLAR_TYPE_UNSPECIFIED',
  'EXEMPLAR_TYPE_NONE',
  'EXEMPLAR_TYPE_INDIVIDUAL',
  'EXEMPLAR_TYPE_SPAN',
])

export type TypesV1ExemplarType = Schema.Schema.Type<typeof TypesV1ExemplarTypeSchema>

export const QuerierV1SelectHeatmapRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypeID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        jsonSchemaExamples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Label selector string',
        jsonSchemaExamples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
    step: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Query resolution step width in seconds' }),
    ),
    groupBy: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['pod']] })).annotate({
        description: 'Group by labels',
        jsonSchemaExamples: [['pod']],
      }),
    ),
    queryType: Schema.optionalKey(
      QuerierV1HeatmapQueryTypeSchema.annotate({
        description: 'Query type: individual profiles or span profiles',
        jsonSchemaExamples: ['HEATMAP_QUERY_TYPE_SPAN'],
      }),
    ),
    exemplarType: Schema.optionalKey(
      TypesV1ExemplarTypeSchema.annotate({
        description:
          'Type of exemplars to include in the response. Needs to matching query_type or be NONE',
        jsonSchemaExamples: ['EXEMPLAR_TYPE_SPAN'],
      }),
    ),
    limit: Schema.optionalKey(
      Schema.NullOr(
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
        ]),
      ).annotate({ description: 'Select the top N series by total value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'profileTypeID',
        'labelSelector',
        'start',
        'end',
        'step',
        'groupBy',
        'queryType',
        'exemplarType',
        'limit',
      ].includes(key),
    ),
  ),
)

export type QuerierV1SelectHeatmapRequest = Schema.Schema.Type<
  typeof QuerierV1SelectHeatmapRequestSchema
>

export const TypesV1ExemplarSchema = Schema.StructWithRest(
  Schema.Struct({
    timestamp: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch when the profile was captured.',
        jsonSchemaExamples: ['1730000023000'],
      }),
    ),
    profileId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for the profile (UUID).',
        jsonSchemaExamples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
      }),
    ),
    spanId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Span ID if this profile was split by span during ingestion.',
        jsonSchemaExamples: ['00f067aa0ba902b7'],
      }),
    ),
    value: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        jsonSchemaExamples: ['2450000000'],
      }),
    ),
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description:
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
      }),
    ),
    traceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
        jsonSchemaExamples: ['4bf92f3577b34da6a3ce929d0e0e4736'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['timestamp', 'profileId', 'spanId', 'value', 'labels', 'traceId'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  })

export type TypesV1Exemplar = Schema.Schema.Type<typeof TypesV1ExemplarSchema>

export const TypesV1HeatmapSlotSchema = Schema.StructWithRest(
  Schema.Struct({
    timestamp: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
      }),
    ),
    yMin: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({ description: 'Minimum y value' }),
    ),
    counts: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'How many matches',
      }),
    ),
    exemplars: Schema.optionalKey(
      Schema.Array(TypesV1ExemplarSchema).annotate({ description: 'Provide exemplars' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['timestamp', 'yMin', 'counts', 'exemplars'].includes(key)),
  ),
)

export type TypesV1HeatmapSlot = Schema.Schema.Type<typeof TypesV1HeatmapSlotSchema>

export const TypesV1HeatmapSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
    slots: Schema.optionalKey(Schema.Array(TypesV1HeatmapSlotSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['labels', 'slots'].includes(key)),
  ),
)

export type TypesV1HeatmapSeries = Schema.Schema.Type<typeof TypesV1HeatmapSeriesSchema>

export const QuerierV1SelectHeatmapResponseSchema = Schema.StructWithRest(
  Schema.Struct({ series: Schema.optionalKey(Schema.Array(TypesV1HeatmapSeriesSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['series'].includes(key))))

export type QuerierV1SelectHeatmapResponse = Schema.Schema.Type<
  typeof QuerierV1SelectHeatmapResponseSchema
>

export const QuerierV1SelectMergeProfileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypeID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        jsonSchemaExamples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Label selector string',
        jsonSchemaExamples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
    maxNodes: Schema.optionalKey(
      Schema.NullOr(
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
        ]),
      ).annotate({
        description:
          "Limit the nodes returned to only show the node with the max_node's biggest\n total",
      }),
    ),
    stackTraceSelector: Schema.optionalKey(
      Schema.NullOr(TypesV1StackTraceSelectorSchema).annotate({
        description: 'Select stack traces that match the provided selector.',
      }),
    ),
    profileIdSelector: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }),
      ).annotate({
        description: 'List of Profile UUIDs to query',
        jsonSchemaExamples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
      }),
    ),
    traceIdSelector: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['7c9e66797425440de944be07fc1f90ae']] }),
      ).annotate({
        description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
        jsonSchemaExamples: [['7c9e66797425440de944be07fc1f90ae']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'profileTypeID',
        'labelSelector',
        'start',
        'end',
        'maxNodes',
        'stackTraceSelector',
        'profileIdSelector',
        'traceIdSelector',
      ].includes(key),
    ),
  ),
)

export type QuerierV1SelectMergeProfileRequest = Schema.Schema.Type<
  typeof QuerierV1SelectMergeProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypeID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        jsonSchemaExamples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Label selector string',
        jsonSchemaExamples: ['{namespace="my-namespace"}'],
      }),
    ),
    spanSelector: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }),
      ).annotate({
        description: 'List of Span IDs to query',
        jsonSchemaExamples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
    maxNodes: Schema.optionalKey(
      Schema.NullOr(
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
        ]),
      ).annotate({
        description:
          "Limit the nodes returned to only show the node with the max_node's biggest\n total",
      }),
    ),
    format: Schema.optionalKey(
      QuerierV1ProfileFormatSchema.annotate({
        description:
          'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'profileTypeID',
        'labelSelector',
        'spanSelector',
        'start',
        'end',
        'maxNodes',
        'format',
      ].includes(key),
    ),
  ),
)

export type QuerierV1SelectMergeSpanProfileRequest = Schema.Schema.Type<
  typeof QuerierV1SelectMergeSpanProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    flamegraph: Schema.optionalKey(QuerierV1FlameGraphSchema),
    tree: Schema.optionalKey(Schema.String.annotate({ description: 'Pyroscope tree bytes.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['flamegraph', 'tree'].includes(key)),
  ),
)

export type QuerierV1SelectMergeSpanProfileResponse = Schema.Schema.Type<
  typeof QuerierV1SelectMergeSpanProfileResponseSchema
>

export const QuerierV1SelectMergeStacktracesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    flamegraph: Schema.optionalKey(QuerierV1FlameGraphSchema),
    tree: Schema.optionalKey(Schema.String.annotate({ description: 'Pyroscope tree bytes.' })),
    dot: Schema.optionalKey(Schema.String.annotate({ description: 'DOT graph representation.' })),
    async: Schema.optionalKey(
      Schema.NullOr(QuerierV1AsyncQueryResponseSchema).annotate({
        description: '(experimental) Used for responding to async queries.',
      }),
    ),
    pprof: Schema.optionalKey(
      QuerierV1PprofProfileSchema.annotate({ description: 'Profile in pprof format.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['flamegraph', 'tree', 'dot', 'async', 'pprof'].includes(key),
    ),
  ),
)

export type QuerierV1SelectMergeStacktracesResponse = Schema.Schema.Type<
  typeof QuerierV1SelectMergeStacktracesResponseSchema
>

export const TypesV1TimeSeriesAggregationTypeSchema = Schema.Literals([
  'TIME_SERIES_AGGREGATION_TYPE_SUM',
  'TIME_SERIES_AGGREGATION_TYPE_AVERAGE',
])

export type TypesV1TimeSeriesAggregationType = Schema.Schema.Type<
  typeof TypesV1TimeSeriesAggregationTypeSchema
>

export const QuerierV1SelectSeriesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypeID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        jsonSchemaExamples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Label selector string',
        jsonSchemaExamples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
    groupBy: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['pod']] })).annotate({
        jsonSchemaExamples: [['pod']],
      }),
    ),
    step: Schema.optionalKey(Schema.Number),
    aggregation: Schema.optionalKey(
      Schema.NullOr(TypesV1TimeSeriesAggregationTypeSchema).annotate({
        description: 'Query resolution step width in seconds',
      }),
    ),
    stackTraceSelector: Schema.optionalKey(
      Schema.NullOr(TypesV1StackTraceSelectorSchema).annotate({
        description: 'Select stack traces that match the provided selector.',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.NullOr(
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
        ]),
      ).annotate({ description: 'Select the top N series by total value.' }),
    ),
    exemplarType: Schema.optionalKey(
      TypesV1ExemplarTypeSchema.annotate({
        description: 'Type of exemplars to include in the response.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'profileTypeID',
        'labelSelector',
        'start',
        'end',
        'groupBy',
        'step',
        'aggregation',
        'stackTraceSelector',
        'limit',
        'exemplarType',
      ].includes(key),
    ),
  ),
)

export type QuerierV1SelectSeriesRequest = Schema.Schema.Type<
  typeof QuerierV1SelectSeriesRequestSchema
>

export const TypesV1ProfileAnnotationSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(Schema.String.annotate({ description: 'Annotation key [hidden]' })),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'Annotation value [hidden]' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  })

export type TypesV1ProfileAnnotation = Schema.Schema.Type<typeof TypesV1ProfileAnnotationSchema>

export const TypesV1PointSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.Number),
    timestamp: Schema.optionalKey(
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
      ]).annotate({ description: 'Milliseconds unix timestamp' }),
    ),
    annotations: Schema.optionalKey(Schema.Array(TypesV1ProfileAnnotationSchema)),
    exemplars: Schema.optionalKey(
      Schema.Array(TypesV1ExemplarSchema).annotate({
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['value', 'timestamp', 'annotations', 'exemplars'].includes(key),
    ),
  ),
)

export type TypesV1Point = Schema.Schema.Type<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
    points: Schema.optionalKey(Schema.Array(TypesV1PointSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['labels', 'points'].includes(key)),
  ),
)

export type TypesV1Series = Schema.Schema.Type<typeof TypesV1SeriesSchema>

export const QuerierV1SelectSeriesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ series: Schema.optionalKey(Schema.Array(TypesV1SeriesSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['series'].includes(key))))

export type QuerierV1SelectSeriesResponse = Schema.Schema.Type<
  typeof QuerierV1SelectSeriesResponseSchema
>

export const QuerierV1SeriesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    matchers: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: [['{namespace="my-namespace"}']] }),
      ).annotate({
        description: 'List of label selector to apply to the result.',
        jsonSchemaExamples: [['{namespace="my-namespace"}']],
      }),
    ),
    labelNames: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of label_names to request. If empty will return all label names in the\n result.',
      }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({ description: 'queried.', jsonSchemaExamples: ['1676289600000'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['matchers', 'labelNames', 'start', 'end'].includes(key)),
  ),
)

export type QuerierV1SeriesRequest = Schema.Schema.Type<typeof QuerierV1SeriesRequestSchema>

export const TypesV1LabelsSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['labels'].includes(key))))

export type TypesV1Labels = Schema.Schema.Type<typeof TypesV1LabelsSchema>

export const QuerierV1SeriesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ labelsSet: Schema.optionalKey(Schema.Array(TypesV1LabelsSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['labelsSet'].includes(key))),
)

export type QuerierV1SeriesResponse = Schema.Schema.Type<typeof QuerierV1SeriesResponseSchema>

export const TypesV1GetProfileStatsRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type TypesV1GetProfileStatsRequest = Schema.Schema.Type<
  typeof TypesV1GetProfileStatsRequestSchema
>

export const TypesV1GetProfileStatsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    dataIngested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether we received any data at any time in the past.',
      }),
    ),
    oldestProfileTime: Schema.optionalKey(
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
    newestProfileTime: Schema.optionalKey(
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dataIngested', 'oldestProfileTime', 'newestProfileTime'].includes(key),
    ),
  ),
)

export type TypesV1GetProfileStatsResponse = Schema.Schema.Type<
  typeof TypesV1GetProfileStatsResponseSchema
>

export const TypesV1LabelNamesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    matchers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of Label selectors' }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Query from this point in time, given in Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Query to this point in time, given in Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['matchers', 'start', 'end'].includes(key)),
  ),
)

export type TypesV1LabelNamesRequest = Schema.Schema.Type<typeof TypesV1LabelNamesRequestSchema>

export const TypesV1LabelNamesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ names: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['names'].includes(key))))

export type TypesV1LabelNamesResponse = Schema.Schema.Type<typeof TypesV1LabelNamesResponseSchema>

export const TypesV1LabelValuesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the label',
        jsonSchemaExamples: ['service_name'],
      }),
    ),
    matchers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of Label selectors' }),
    ),
    start: Schema.optionalKey(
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
      ]).annotate({
        description: 'Query from this point in time, given in Milliseconds since epoch.',
        jsonSchemaExamples: ['1676282400000'],
      }),
    ),
    end: Schema.optionalKey(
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
      ]).annotate({
        description: 'Query to this point in time, given in Milliseconds since epoch.',
        jsonSchemaExamples: ['1676289600000'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'matchers', 'start', 'end'].includes(key)),
  ),
)

export type TypesV1LabelValuesRequest = Schema.Schema.Type<typeof TypesV1LabelValuesRequestSchema>

export const TypesV1LabelValuesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ names: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['names'].includes(key))))

export type TypesV1LabelValuesResponse = Schema.Schema.Type<typeof TypesV1LabelValuesResponseSchema>

export const postQuerierV1QuerierServiceAnalyzeQueryHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1AnalyzeQueryRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1AnalyzeQueryResponseSchema),
})

export const postQuerierV1QuerierServiceDiffHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1DiffRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1DiffResponseSchema),
})

export const postQuerierV1QuerierServiceGetProfileStatsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TypesV1GetProfileStatsRequestSchema),
  response: Schema.toStandardSchemaV1(TypesV1GetProfileStatsResponseSchema),
})

export const postQuerierV1QuerierServiceLabelNamesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TypesV1LabelNamesRequestSchema),
  response: Schema.toStandardSchemaV1(TypesV1LabelNamesResponseSchema),
})

export const postQuerierV1QuerierServiceLabelValuesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TypesV1LabelValuesRequestSchema),
  response: Schema.toStandardSchemaV1(TypesV1LabelValuesResponseSchema),
})

export const postQuerierV1QuerierServiceProfileTypesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1ProfileTypesRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1ProfileTypesResponseSchema),
})

export const postQuerierV1QuerierServiceQueryAnomaliesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1QueryAnomaliesRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1QueryAnomaliesResponseSchema),
})

export const postQuerierV1QuerierServiceSelectHeatmapHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1SelectHeatmapRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1SelectHeatmapResponseSchema),
})

export const postQuerierV1QuerierServiceSelectMergeProfileHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1SelectMergeProfileRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleV1ProfileSchema),
})

export const postQuerierV1QuerierServiceSelectMergeSpanProfileHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1SelectMergeSpanProfileRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1SelectMergeSpanProfileResponseSchema),
})

export const postQuerierV1QuerierServiceSelectMergeStacktracesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1SelectMergeStacktracesRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1SelectMergeStacktracesResponseSchema),
})

export const postQuerierV1QuerierServiceSelectSeriesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1SelectSeriesRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1SelectSeriesResponseSchema),
})

export const postQuerierV1QuerierServiceSeriesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(QuerierV1SeriesRequestSchema),
  response: Schema.toStandardSchemaV1(QuerierV1SeriesResponseSchema),
})
