import { Schema, SchemaTransformation } from 'effect'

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'systemName', 'filename', 'startLine'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'google.v1.Function' })

export type GoogleV1Function = Schema.Schema.Type<typeof GoogleV1FunctionSchema>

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['functionId', 'line'].includes(key)),
    ),
  )
  .annotate({ identifier: 'google.v1.Line' })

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
  .annotate({ identifier: 'google.v1.Location' })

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
)
  .check(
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
  .annotate({ identifier: 'google.v1.Mapping' })

export type GoogleV1Mapping = Schema.Schema.Type<typeof GoogleV1MappingSchema>

export const MetastoreV1DatasetSchema = Schema.StructWithRest(
  Schema.Struct({
    format: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tenant: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minTime: Schema.optionalKey(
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
    maxTime: Schema.optionalKey(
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
    tableOfContents: Schema.optionalKey(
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
          'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
      }),
    ),
    size: Schema.optionalKey(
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
      ]).annotate({ description: 'Size of the dataset in bytes.' }),
    ),
    labels: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'format',
          'tenant',
          'name',
          'minTime',
          'maxTime',
          'tableOfContents',
          'size',
          'labels',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'metastore.v1.Dataset' })

export type MetastoreV1Dataset = Schema.Schema.Type<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = Schema.StructWithRest(
  Schema.Struct({
    formatVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
      }),
    ),
    tenant: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'If empty, datasets belong to distinct tenants.',
      }),
    ),
    shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    compactionLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    minTime: Schema.optionalKey(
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
    maxTime: Schema.optionalKey(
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
    createdBy: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metadataOffset: Schema.optionalKey(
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
    size: Schema.optionalKey(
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
    datasets: Schema.optionalKey(Schema.Array(MetastoreV1DatasetSchema)),
    stringTable: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'formatVersion',
          'id',
          'tenant',
          'shard',
          'compactionLevel',
          'minTime',
          'maxTime',
          'createdBy',
          'metadataOffset',
          'size',
          'datasets',
          'stringTable',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  })
  .annotate({ identifier: 'metastore.v1.BlockMeta' })

export type MetastoreV1BlockMeta = Schema.Schema.Type<typeof MetastoreV1BlockMetaSchema>

export const QuerierV1HeatmapQueryTypeSchema = Schema.Literals([
  'HEATMAP_QUERY_TYPE_UNSPECIFIED',
  'HEATMAP_QUERY_TYPE_INDIVIDUAL',
  'HEATMAP_QUERY_TYPE_SPAN',
]).annotate({ identifier: 'querier.v1.HeatmapQueryType' })

export type QuerierV1HeatmapQueryType = Schema.Schema.Type<typeof QuerierV1HeatmapQueryTypeSchema>

export const QuerierV1TimeSeriesAnomalyTypeSchema = Schema.Literals([
  'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
  'TIME_SERIES_ANOMALY_TYPE_SPIKE',
  'TIME_SERIES_ANOMALY_TYPE_DROP',
  'TIME_SERIES_ANOMALY_TYPE_INCREASE',
  'TIME_SERIES_ANOMALY_TYPE_DECREASE',
]).annotate({ identifier: 'querier.v1.TimeSeriesAnomalyType' })

export type QuerierV1TimeSeriesAnomalyType = Schema.Schema.Type<
  typeof QuerierV1TimeSeriesAnomalyTypeSchema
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'types.v1.LabelPair' })

export type TypesV1LabelPair = Schema.Schema.Type<typeof TypesV1LabelPairSchema>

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
)
  .check(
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
  .annotate({ identifier: 'querier.v1.TimeSeriesAnomaly' })

export type QuerierV1TimeSeriesAnomaly = Schema.Schema.Type<typeof QuerierV1TimeSeriesAnomalySchema>

export const QueryV1AttributeTableSchema = Schema.StructWithRest(
  Schema.Struct({
    keys: Schema.optionalKey(Schema.Array(Schema.String)),
    values: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['keys', 'values'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.AttributeTable' })

export type QueryV1AttributeTable = Schema.Schema.Type<typeof QueryV1AttributeTableSchema>

export const QueryV1BlockExecutionSchema = Schema.StructWithRest(
  Schema.Struct({
    blockId: Schema.optionalKey(Schema.String),
    startTimeNs: Schema.optionalKey(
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
    endTimeNs: Schema.optionalKey(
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
    datasetsProcessed: Schema.optionalKey(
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
    size: Schema.optionalKey(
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
    shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    compactionLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'blockId',
          'startTimeNs',
          'endTimeNs',
          'datasetsProcessed',
          'size',
          'shard',
          'compactionLevel',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'BlockExecution captures execution details for a single block.' })
  .annotate({ identifier: 'query.v1.BlockExecution' })

export type QueryV1BlockExecution = Schema.Schema.Type<typeof QueryV1BlockExecutionSchema>

export const QueryV1QueryNodeTypeSchema = Schema.Literals(['UNKNOWN', 'MERGE', 'READ']).annotate({
  identifier: 'query.v1.QueryNode.Type',
})

export type QueryV1QueryNodeType = Schema.Schema.Type<typeof QueryV1QueryNodeTypeSchema>

type QueryV1QueryNodeType2 = {
  type?: Schema.Schema.Type<typeof QueryV1QueryNodeTypeSchema>
  children?: readonly QueryV1QueryNodeType2[]
  blocks?: readonly Schema.Schema.Type<typeof MetastoreV1BlockMetaSchema>[]
}

export const QueryV1QueryNodeSchema: Schema.Codec<QueryV1QueryNodeType2, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(QueryV1QueryNodeTypeSchema),
      children: Schema.optionalKey(Schema.Array(Schema.suspend(() => QueryV1QueryNodeSchema))),
      blocks: Schema.optionalKey(Schema.Array(MetastoreV1BlockMetaSchema)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['type', 'children', 'blocks'].includes(key)),
      ),
    )
    .annotate({ identifier: 'query.v1.QueryNode' })

export type QueryV1QueryNode = Schema.Schema.Type<typeof QueryV1QueryNodeSchema>

export const QueryV1QueryPlanSchema = Schema.StructWithRest(
  Schema.Struct({ root: Schema.optionalKey(QueryV1QueryNodeSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['root'].includes(key))))
  .annotate({
    description:
      'A query plan is represented by a directed acyclic graph (DAG),\n where each node is either a "merge" node or a "read" node.\n\n Merge nodes reference other nodes in the plan as their "children".\n Read nodes reference the blocks which contain the actual data to be processed.',
  })
  .annotate({ identifier: 'query.v1.QueryPlan' })

export type QueryV1QueryPlan = Schema.Schema.Type<typeof QueryV1QueryPlanSchema>

export const QueryV1ExecutionStatsSchema = Schema.StructWithRest(
  Schema.Struct({
    blocksRead: Schema.optionalKey(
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
    datasetsProcessed: Schema.optionalKey(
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
    blockExecutions: Schema.optionalKey(Schema.Array(QueryV1BlockExecutionSchema)),
    bytesFetched: Schema.optionalKey(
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
          'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
      }),
    ),
    processingDurationNs: Schema.optionalKey(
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
          'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
      }),
    ),
    backoffDurationNs: Schema.optionalKey(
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
          'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
      }),
    ),
    unaccountedDurationNs: Schema.optionalKey(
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
          'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'blocksRead',
          'datasetsProcessed',
          'blockExecutions',
          'bytesFetched',
          'processingDurationNs',
          'backoffDurationNs',
          'unaccountedDurationNs',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'ExecutionStats captures statistics for READ and MERGE node execution.',
  })
  .annotate({ identifier: 'query.v1.ExecutionStats' })

export type QueryV1ExecutionStats = Schema.Schema.Type<typeof QueryV1ExecutionStatsSchema>

type QueryV1ExecutionNodeType = {
  type?: Schema.Schema.Type<typeof QueryV1QueryNodeTypeSchema>
  executor?: string
  startTimeNs?: number | string
  endTimeNs?: number | string
  children?: readonly QueryV1ExecutionNodeType[]
  stats?: Schema.Schema.Type<typeof QueryV1ExecutionStatsSchema>
  error?: string
}

export const QueryV1ExecutionNodeSchema: Schema.Codec<QueryV1ExecutionNodeType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(QueryV1QueryNodeTypeSchema),
      executor: Schema.optionalKey(Schema.String),
      startTimeNs: Schema.optionalKey(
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
      endTimeNs: Schema.optionalKey(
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
      children: Schema.optionalKey(Schema.Array(Schema.suspend(() => QueryV1ExecutionNodeSchema))),
      stats: Schema.optionalKey(QueryV1ExecutionStatsSchema),
      error: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['type', 'executor', 'startTimeNs', 'endTimeNs', 'children', 'stats', 'error'].includes(
            key,
          ),
        ),
      ),
    )
    .annotate({
      description: 'ExecutionNode captures how a query plan node was actually executed.',
    })
    .annotate({ identifier: 'query.v1.ExecutionNode' })

export type QueryV1ExecutionNode = Schema.Schema.Type<typeof QueryV1ExecutionNodeSchema>

export const QueryV1DiagnosticsSchema = Schema.StructWithRest(
  Schema.Struct({
    queryPlan: Schema.optionalKey(QueryV1QueryPlanSchema),
    executionNode: Schema.optionalKey(QueryV1ExecutionNodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['queryPlan', 'executionNode'].includes(key)),
    ),
  )
  .annotate({ description: 'Diagnostic messages, events, statistics, analytics, etc.' })
  .annotate({ identifier: 'query.v1.Diagnostics' })

export type QueryV1Diagnostics = Schema.Schema.Type<typeof QueryV1DiagnosticsSchema>

export const QueryV1ExemplarSchema = Schema.StructWithRest(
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
      ]).annotate({ description: 'Milliseconds unix timestamp' }),
    ),
    profileId: Schema.optionalKey(Schema.String),
    spanId: Schema.optionalKey(Schema.String),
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
      ]),
    ),
    attributeRefs: Schema.optionalKey(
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['timestamp', 'profileId', 'spanId', 'value', 'attributeRefs'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.Exemplar' })

export type QueryV1Exemplar = Schema.Schema.Type<typeof QueryV1ExemplarSchema>

export const QueryV1HeatmapPointSchema = Schema.StructWithRest(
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
      ]).annotate({ description: 'Milliseconds since epoch when the profile was captured.' }),
    ),
    profileId: Schema.optionalKey(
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
          'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
      }),
    ),
    spanId: Schema.optionalKey(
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
      ]).annotate({ description: 'Span ID if this profile was split by span during ingestion' }),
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
      }),
    ),
    attributeRefs: Schema.optionalKey(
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
      ).annotate({ description: 'labels as references into AttributeTable' }),
    ),
    traceId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Trace ID associated with the span, if present.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['timestamp', 'profileId', 'spanId', 'value', 'attributeRefs', 'traceId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.HeatmapPoint' })

export type QueryV1HeatmapPoint = Schema.Schema.Type<typeof QueryV1HeatmapPointSchema>

export const TypesV1ExemplarTypeSchema = Schema.Literals([
  'EXEMPLAR_TYPE_UNSPECIFIED',
  'EXEMPLAR_TYPE_NONE',
  'EXEMPLAR_TYPE_INDIVIDUAL',
  'EXEMPLAR_TYPE_SPAN',
]).annotate({ identifier: 'types.v1.ExemplarType' })

export type TypesV1ExemplarType = Schema.Schema.Type<typeof TypesV1ExemplarTypeSchema>

export const QueryV1HeatmapQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    step: Schema.optionalKey(Schema.Number),
    groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
    queryType: Schema.optionalKey(QuerierV1HeatmapQueryTypeSchema),
    limit: Schema.optionalKey(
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
    exemplarType: Schema.optionalKey(TypesV1ExemplarTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['step', 'groupBy', 'queryType', 'limit', 'exemplarType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.HeatmapQuery' })

export type QueryV1HeatmapQuery = Schema.Schema.Type<typeof QueryV1HeatmapQuerySchema>

export const QueryV1HeatmapSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    attributeRefs: Schema.optionalKey(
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
    points: Schema.optionalKey(
      Schema.Array(QueryV1HeatmapPointSchema).annotate({
        description: 'Points are timestamp, then span_id, then porfile_id ordered',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['attributeRefs', 'points'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.HeatmapSeries' })

export type QueryV1HeatmapSeries = Schema.Schema.Type<typeof QueryV1HeatmapSeriesSchema>

export const QueryV1HeatmapReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1HeatmapQuerySchema),
    heatmapSeries: Schema.optionalKey(Schema.Array(QueryV1HeatmapSeriesSchema)),
    attributeTable: Schema.optionalKey(QueryV1AttributeTableSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'heatmapSeries', 'attributeTable'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.HeatmapReport' })

export type QueryV1HeatmapReport = Schema.Schema.Type<typeof QueryV1HeatmapReportSchema>

export const QueryV1InvokeOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    sanitizeOnMerge: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Query workers might not have access to the tenant\n overrides, therefore all the necessary options should\n be listed in the request explicitly.',
      }),
    ),
    collectDiagnostics: Schema.optionalKey(Schema.Boolean),
    finalize: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Run final report processing after this invocation completes. Set only for\n the root invocation; child invocations must clear this flag.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['sanitizeOnMerge', 'collectDiagnostics', 'finalize'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.InvokeOptions' })

export type QueryV1InvokeOptions = Schema.Schema.Type<typeof QueryV1InvokeOptionsSchema>

export const QueryV1QueryTypeSchema = Schema.Literals([
  'QUERY_UNSPECIFIED',
  'QUERY_LABEL_NAMES',
  'QUERY_LABEL_VALUES',
  'QUERY_SERIES_LABELS',
  'QUERY_TIME_SERIES',
  'QUERY_TREE',
  'QUERY_PPROF',
  'QUERY_HEATMAP',
  'QUERY_TIME_SERIES_COMPACT',
  'QUERY_PROFILE_PRESENCE',
  'QUERY_TIME_SERIES_ANALYSIS',
]).annotate({ identifier: 'query.v1.QueryType' })

export type QueryV1QueryType = Schema.Schema.Type<typeof QueryV1QueryTypeSchema>

export const QueryV1LabelNamesQuerySchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'query.v1.LabelNamesQuery' })

export type QueryV1LabelNamesQuery = Schema.Schema.Type<typeof QueryV1LabelNamesQuerySchema>

export const QueryV1LabelValuesQuerySchema = Schema.StructWithRest(
  Schema.Struct({ labelName: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['labelName'].includes(key))),
  )
  .annotate({ identifier: 'query.v1.LabelValuesQuery' })

export type QueryV1LabelValuesQuery = Schema.Schema.Type<typeof QueryV1LabelValuesQuerySchema>

export const QueryV1SeriesLabelsQuerySchema = Schema.StructWithRest(
  Schema.Struct({ labelNames: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['labelNames'].includes(key))),
  )
  .annotate({ identifier: 'query.v1.SeriesLabelsQuery' })

export type QueryV1SeriesLabelsQuery = Schema.Schema.Type<typeof QueryV1SeriesLabelsQuerySchema>

export const QueryV1TimeSeriesQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    step: Schema.optionalKey(Schema.Number),
    groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
    limit: Schema.optionalKey(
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
    exemplarType: Schema.optionalKey(TypesV1ExemplarTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['step', 'groupBy', 'limit', 'exemplarType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.TimeSeriesQuery' })

export type QueryV1TimeSeriesQuery = Schema.Schema.Type<typeof QueryV1TimeSeriesQuerySchema>

export const TypesV1LocationSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'types.v1.Location' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['keepLocations', 'aggregateCallees'].includes(key)),
    ),
  )
  .annotate({ identifier: 'types.v1.GoPGO' })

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
  .annotate({ identifier: 'types.v1.StackTraceSelector' })

export type TypesV1StackTraceSelector = Schema.Schema.Type<typeof TypesV1StackTraceSelectorSchema>

export const QueryV1TreeQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    maxNodes: Schema.optionalKey(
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
    spanSelector: Schema.optionalKey(Schema.Array(Schema.String)),
    stackTraceSelector: Schema.optionalKey(Schema.NullOr(TypesV1StackTraceSelectorSchema)),
    profileIdSelector: Schema.optionalKey(Schema.Array(Schema.String)),
    fullSymbols: Schema.optionalKey(Schema.Boolean),
    traceIdSelector: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'maxNodes',
          'spanSelector',
          'stackTraceSelector',
          'profileIdSelector',
          'fullSymbols',
          'traceIdSelector',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.TreeQuery' })

export type QueryV1TreeQuery = Schema.Schema.Type<typeof QueryV1TreeQuerySchema>

export const QueryV1PprofQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    maxNodes: Schema.optionalKey(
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
    stackTraceSelector: Schema.optionalKey(Schema.NullOr(TypesV1StackTraceSelectorSchema)),
    profileIdSelector: Schema.optionalKey(Schema.Array(Schema.String)),
    spanSelector: Schema.optionalKey(Schema.Array(Schema.String)),
    traceIdSelector: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'TODO(kolesnikovae): Go PGO options.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'maxNodes',
          'stackTraceSelector',
          'profileIdSelector',
          'spanSelector',
          'traceIdSelector',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.PprofQuery' })

export type QueryV1PprofQuery = Schema.Schema.Type<typeof QueryV1PprofQuerySchema>

export const QueryV1ProfilePresenceQuerySchema = Schema.StructWithRest(
  Schema.Struct({ profileIdSelector: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['profileIdSelector'].includes(key)),
    ),
  )
  .annotate({
    description:
      '(Experimental) ProfilePresenceQuery checks which of profile_id_selector are actually\n present in the queried data (matching the label selector and time range), without\n resolving symbols or building a merged profile.',
  })
  .annotate({ identifier: 'query.v1.ProfilePresenceQuery' })

export type QueryV1ProfilePresenceQuery = Schema.Schema.Type<
  typeof QueryV1ProfilePresenceQuerySchema
>

export const QueryV1TimeSeriesAnalysisConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    baselineWindow: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of preceding observed points used to calculate the baseline.',
      }),
    ),
    confirmationWindow: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of subsequent observed points used to classify an event.',
      }),
    ),
    minimumSustainedPoints: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of elevated points required for an event to be sustained.',
      }),
    ),
    minimumRelativeChange: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Minimum absolute fractional deviation from the baseline.',
      }),
    ),
    scoreThreshold: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Minimum robust score, based on median absolute deviation.',
      }),
    ),
    recoveryThresholdRatio: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Fraction of minimum_relative_change used to decide recovery.',
      }),
    ),
    flatnessThreshold: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Maximum normalized range for a series to be considered flat.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'baselineWindow',
          'confirmationWindow',
          'minimumSustainedPoints',
          'minimumRelativeChange',
          'scoreThreshold',
          'recoveryThresholdRatio',
          'flatnessThreshold',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.TimeSeriesAnalysisConfig' })

export type QueryV1TimeSeriesAnalysisConfig = Schema.Schema.Type<
  typeof QueryV1TimeSeriesAnalysisConfigSchema
>

export const QueryV1TimeSeriesAnalysisQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    step: Schema.optionalKey(Schema.Number),
    groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
    limit: Schema.optionalKey(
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
    config: Schema.optionalKey(QueryV1TimeSeriesAnalysisConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['step', 'groupBy', 'limit', 'config'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.TimeSeriesAnalysisQuery' })

export type QueryV1TimeSeriesAnalysisQuery = Schema.Schema.Type<
  typeof QueryV1TimeSeriesAnalysisQuerySchema
>

export const QueryV1QuerySchema = Schema.StructWithRest(
  Schema.Struct({
    queryType: Schema.optionalKey(QueryV1QueryTypeSchema),
    labelNames: Schema.optionalKey(
      QueryV1LabelNamesQuerySchema.annotate({
        description:
          'Exactly one of the following fields should be set,\n depending on the query type.',
      }),
    ),
    labelValues: Schema.optionalKey(QueryV1LabelValuesQuerySchema),
    seriesLabels: Schema.optionalKey(QueryV1SeriesLabelsQuerySchema),
    timeSeries: Schema.optionalKey(QueryV1TimeSeriesQuerySchema),
    tree: Schema.optionalKey(QueryV1TreeQuerySchema),
    pprof: Schema.optionalKey(QueryV1PprofQuerySchema),
    heatmap: Schema.optionalKey(QueryV1HeatmapQuerySchema),
    timeSeriesCompact: Schema.optionalKey(QueryV1TimeSeriesQuerySchema),
    profilePresence: Schema.optionalKey(QueryV1ProfilePresenceQuerySchema),
    timeSeriesAnalysis: Schema.optionalKey(
      QueryV1TimeSeriesAnalysisQuerySchema.annotate({
        description: 'function_details\n call_graph\n top_table\n ...',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'queryType',
          'labelNames',
          'labelValues',
          'seriesLabels',
          'timeSeries',
          'tree',
          'pprof',
          'heatmap',
          'timeSeriesCompact',
          'profilePresence',
          'timeSeriesAnalysis',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.Query' })

export type QueryV1Query = Schema.Schema.Type<typeof QueryV1QuerySchema>

export const QueryV1InvokeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    tenant: Schema.optionalKey(Schema.Array(Schema.String)),
    startTime: Schema.optionalKey(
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
    endTime: Schema.optionalKey(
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
    labelSelector: Schema.optionalKey(Schema.String),
    query: Schema.optionalKey(Schema.Array(QueryV1QuerySchema)),
    queryPlan: Schema.optionalKey(QueryV1QueryPlanSchema),
    options: Schema.optionalKey(QueryV1InvokeOptionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'tenant',
          'startTime',
          'endTime',
          'labelSelector',
          'query',
          'queryPlan',
          'options',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.InvokeRequest' })

export type QueryV1InvokeRequest = Schema.Schema.Type<typeof QueryV1InvokeRequestSchema>

export const QueryV1ReportTypeSchema = Schema.Literals([
  'REPORT_UNSPECIFIED',
  'REPORT_LABEL_NAMES',
  'REPORT_LABEL_VALUES',
  'REPORT_SERIES_LABELS',
  'REPORT_TIME_SERIES',
  'REPORT_TREE',
  'REPORT_PPROF',
  'REPORT_HEATMAP',
  'REPORT_TIME_SERIES_COMPACT',
  'REPORT_PROFILE_PRESENCE',
  'REPORT_TIME_SERIES_ANALYSIS',
]).annotate({ identifier: 'query.v1.ReportType' })

export type QueryV1ReportType = Schema.Schema.Type<typeof QueryV1ReportTypeSchema>

export const QueryV1LabelNamesReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1LabelNamesQuerySchema),
    labelNames: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'labelNames'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.LabelNamesReport' })

export type QueryV1LabelNamesReport = Schema.Schema.Type<typeof QueryV1LabelNamesReportSchema>

export const QueryV1LabelValuesReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1LabelValuesQuerySchema),
    labelValues: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'labelValues'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.LabelValuesReport' })

export type QueryV1LabelValuesReport = Schema.Schema.Type<typeof QueryV1LabelValuesReportSchema>

export const TypesV1LabelsSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['labels'].includes(key))))
  .annotate({ identifier: 'types.v1.Labels' })

export type TypesV1Labels = Schema.Schema.Type<typeof TypesV1LabelsSchema>

export const QueryV1SeriesLabelsReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1SeriesLabelsQuerySchema),
    seriesLabels: Schema.optionalKey(Schema.Array(TypesV1LabelsSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'seriesLabels'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.SeriesLabelsReport' })

export type QueryV1SeriesLabelsReport = Schema.Schema.Type<typeof QueryV1SeriesLabelsReportSchema>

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
  .annotate({ identifier: 'types.v1.ProfileAnnotation' })

export type TypesV1ProfileAnnotation = Schema.Schema.Type<typeof TypesV1ProfileAnnotationSchema>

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
  .annotate({ identifier: 'types.v1.Exemplar' })

export type TypesV1Exemplar = Schema.Schema.Type<typeof TypesV1ExemplarSchema>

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'timestamp', 'annotations', 'exemplars'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'types.v1.Point' })

export type TypesV1Point = Schema.Schema.Type<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
    points: Schema.optionalKey(Schema.Array(TypesV1PointSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['labels', 'points'].includes(key)),
    ),
  )
  .annotate({ identifier: 'types.v1.Series' })

export type TypesV1Series = Schema.Schema.Type<typeof TypesV1SeriesSchema>

export const QueryV1TimeSeriesReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1TimeSeriesQuerySchema),
    timeSeries: Schema.optionalKey(Schema.Array(TypesV1SeriesSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'timeSeries'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.TimeSeriesReport' })

export type QueryV1TimeSeriesReport = Schema.Schema.Type<typeof QueryV1TimeSeriesReportSchema>

export const QueryV1TreeSymbolsSchema = Schema.StructWithRest(
  Schema.Struct({
    mappings: Schema.optionalKey(Schema.Array(GoogleV1MappingSchema)),
    locations: Schema.optionalKey(Schema.Array(GoogleV1LocationSchema)),
    functions: Schema.optionalKey(Schema.Array(GoogleV1FunctionSchema)),
    strings: Schema.optionalKey(Schema.Array(Schema.String)),
    mappingHashes: Schema.optionalKey(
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
    locationHashes: Schema.optionalKey(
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
    functionHashes: Schema.optionalKey(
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
    stringHashes: Schema.optionalKey(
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'mappings',
          'locations',
          'functions',
          'strings',
          'mappingHashes',
          'locationHashes',
          'functionHashes',
          'stringHashes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.TreeSymbols' })

export type QueryV1TreeSymbols = Schema.Schema.Type<typeof QueryV1TreeSymbolsSchema>

export const QueryV1TreeReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1TreeQuerySchema),
    tree: Schema.optionalKey(Schema.String),
    symbols: Schema.optionalKey(Schema.NullOr(QueryV1TreeSymbolsSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'tree', 'symbols'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.TreeReport' })

export type QueryV1TreeReport = Schema.Schema.Type<typeof QueryV1TreeReportSchema>

export const QueryV1PprofReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1PprofQuerySchema),
    pprof: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'pprof'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.PprofReport' })

export type QueryV1PprofReport = Schema.Schema.Type<typeof QueryV1PprofReportSchema>

export const QueryV1PointSchema = Schema.StructWithRest(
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
    annotationRefs: Schema.optionalKey(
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
      ).annotate({ description: 'Annotations as references into AttributeTable' }),
    ),
    exemplars: Schema.optionalKey(
      Schema.Array(QueryV1ExemplarSchema).annotate({
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'timestamp', 'annotationRefs', 'exemplars'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.Point' })

export type QueryV1Point = Schema.Schema.Type<typeof QueryV1PointSchema>

export const QueryV1SeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    attributeRefs: Schema.optionalKey(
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
          'References to label key-value pairs in the AttributeTable that identify this series.',
      }),
    ),
    points: Schema.optionalKey(
      Schema.Array(QueryV1PointSchema).annotate({
        description:
          'Time series data points. Each point may contain exemplars with their own attribute_refs.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['attributeRefs', 'points'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Series represents a time series with optimized label storage using attribute references.',
  })
  .annotate({ identifier: 'query.v1.Series' })

export type QueryV1Series = Schema.Schema.Type<typeof QueryV1SeriesSchema>

export const QueryV1TimeSeriesCompactReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1TimeSeriesQuerySchema),
    timeSeries: Schema.optionalKey(Schema.Array(QueryV1SeriesSchema)),
    attributeTable: Schema.optionalKey(QueryV1AttributeTableSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'timeSeries', 'attributeTable'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.TimeSeriesCompactReport' })

export type QueryV1TimeSeriesCompactReport = Schema.Schema.Type<
  typeof QueryV1TimeSeriesCompactReportSchema
>

export const QueryV1ProfilePresenceEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    profileId: Schema.optionalKey(Schema.String),
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      }),
    ),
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
      ]).annotate({ description: "Milliseconds since epoch: the profile's own timestamp." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['profileId', 'labels', 'timestamp'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.ProfilePresenceEntry' })

export type QueryV1ProfilePresenceEntry = Schema.Schema.Type<
  typeof QueryV1ProfilePresenceEntrySchema
>

export const QueryV1ProfilePresenceReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1ProfilePresenceQuerySchema),
    profiles: Schema.optionalKey(
      Schema.Array(QueryV1ProfilePresenceEntrySchema).annotate({
        description:
          'The subset of query.profile_id_selector found present, one entry per profile.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'profiles'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.ProfilePresenceReport' })

export type QueryV1ProfilePresenceReport = Schema.Schema.Type<
  typeof QueryV1ProfilePresenceReportSchema
>

export const QueryV1TimeSeriesAnalysisReportSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(QueryV1TimeSeriesAnalysisQuerySchema),
    timeSeries: Schema.optionalKey(
      Schema.Array(TypesV1SeriesSchema).annotate({
        description:
          'Intermediate series retained so parent query-plan nodes can merge and\n analyze the complete series.',
      }),
    ),
    events: Schema.optionalKey(Schema.Array(QuerierV1TimeSeriesAnomalySchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'timeSeries', 'events'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.TimeSeriesAnalysisReport' })

export type QueryV1TimeSeriesAnalysisReport = Schema.Schema.Type<
  typeof QueryV1TimeSeriesAnalysisReportSchema
>

export const QueryV1ReportSchema = Schema.StructWithRest(
  Schema.Struct({
    reportType: Schema.optionalKey(QueryV1ReportTypeSchema),
    labelNames: Schema.optionalKey(
      QueryV1LabelNamesReportSchema.annotate({
        description:
          'Exactly one of the following fields should be set,\n depending on the report type.',
      }),
    ),
    labelValues: Schema.optionalKey(QueryV1LabelValuesReportSchema),
    seriesLabels: Schema.optionalKey(QueryV1SeriesLabelsReportSchema),
    timeSeries: Schema.optionalKey(QueryV1TimeSeriesReportSchema),
    tree: Schema.optionalKey(QueryV1TreeReportSchema),
    pprof: Schema.optionalKey(QueryV1PprofReportSchema),
    heatmap: Schema.optionalKey(QueryV1HeatmapReportSchema),
    timeSeriesCompact: Schema.optionalKey(QueryV1TimeSeriesCompactReportSchema),
    profilePresence: Schema.optionalKey(QueryV1ProfilePresenceReportSchema),
    timeSeriesAnalysis: Schema.optionalKey(QueryV1TimeSeriesAnalysisReportSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'reportType',
          'labelNames',
          'labelValues',
          'seriesLabels',
          'timeSeries',
          'tree',
          'pprof',
          'heatmap',
          'timeSeriesCompact',
          'profilePresence',
          'timeSeriesAnalysis',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.Report' })

export type QueryV1Report = Schema.Schema.Type<typeof QueryV1ReportSchema>

export const QueryV1InvokeResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    reports: Schema.optionalKey(Schema.Array(QueryV1ReportSchema)),
    diagnostics: Schema.optionalKey(QueryV1DiagnosticsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['reports', 'diagnostics'].includes(key)),
    ),
  )
  .annotate({ identifier: 'query.v1.InvokeResponse' })

export type QueryV1InvokeResponse = Schema.Schema.Type<typeof QueryV1InvokeResponseSchema>

export const QueryV1QueryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    startTime: Schema.optionalKey(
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
    endTime: Schema.optionalKey(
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
    labelSelector: Schema.optionalKey(Schema.String),
    query: Schema.optionalKey(Schema.Array(QueryV1QuerySchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['startTime', 'endTime', 'labelSelector', 'query'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'query.v1.QueryRequest' })

export type QueryV1QueryRequest = Schema.Schema.Type<typeof QueryV1QueryRequestSchema>

export const QueryV1QueryResponseSchema = Schema.StructWithRest(
  Schema.Struct({ reports: Schema.optionalKey(Schema.Array(QueryV1ReportSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['reports'].includes(key))))
  .annotate({ identifier: 'query.v1.QueryResponse' })

export type QueryV1QueryResponse = Schema.Schema.Type<typeof QueryV1QueryResponseSchema>
