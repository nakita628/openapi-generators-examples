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

export const MetastoreV1DatasetSchema = v.partial(
  v.strictObject({
    format: v.pipe(v.number(), v.integer()),
    tenant: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minTime: v.union([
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
    maxTime: v.union([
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
    tableOfContents: v.pipe(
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
        'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
      ),
    ),
    size: v.pipe(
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
      v.description('Size of the dataset in bytes.'),
    ),
    labels: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
      ),
    ),
  }),
)

export type MetastoreV1Dataset = v.InferOutput<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = v.pipe(
  v.partial(
    v.strictObject({
      formatVersion: v.pipe(v.number(), v.integer()),
      id: v.pipe(
        v.string(),
        v.description(
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
        ),
      ),
      tenant: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('If empty, datasets belong to distinct tenants.'),
      ),
      shard: v.pipe(v.number(), v.integer()),
      compactionLevel: v.pipe(v.number(), v.integer()),
      minTime: v.union([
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
      maxTime: v.union([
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
      createdBy: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      metadataOffset: v.union([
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
      size: v.union([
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
      datasets: v.array(MetastoreV1DatasetSchema),
      stringTable: v.pipe(
        v.array(v.string()),
        v.description(
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
        ),
      ),
    }),
  ),
  v.description(
    "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  ),
)

export type MetastoreV1BlockMeta = v.InferOutput<typeof MetastoreV1BlockMetaSchema>

export const QuerierV1HeatmapQueryTypeSchema = v.picklist([
  'HEATMAP_QUERY_TYPE_UNSPECIFIED',
  'HEATMAP_QUERY_TYPE_INDIVIDUAL',
  'HEATMAP_QUERY_TYPE_SPAN',
])

export type QuerierV1HeatmapQueryType = v.InferOutput<typeof QuerierV1HeatmapQueryTypeSchema>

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

export const QueryV1AttributeTableSchema = v.partial(
  v.strictObject({ keys: v.array(v.string()), values: v.array(v.string()) }),
)

export type QueryV1AttributeTable = v.InferOutput<typeof QueryV1AttributeTableSchema>

export const QueryV1BlockExecutionSchema = v.pipe(
  v.partial(
    v.strictObject({
      blockId: v.string(),
      startTimeNs: v.union([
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
      endTimeNs: v.union([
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
      datasetsProcessed: v.union([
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
      size: v.union([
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
      shard: v.pipe(v.number(), v.integer()),
      compactionLevel: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('BlockExecution captures execution details for a single block.'),
)

export type QueryV1BlockExecution = v.InferOutput<typeof QueryV1BlockExecutionSchema>

export const QueryV1QueryNodeTypeSchema = v.picklist(['UNKNOWN', 'MERGE', 'READ'])

export type QueryV1QueryNodeType = v.InferOutput<typeof QueryV1QueryNodeTypeSchema>

type QueryV1QueryNodeType2 = {
  type?: v.InferOutput<typeof QueryV1QueryNodeTypeSchema> | undefined
  children?: QueryV1QueryNodeType2[] | undefined
  blocks?: v.InferOutput<typeof MetastoreV1BlockMetaSchema>[] | undefined
}

export const QueryV1QueryNodeSchema: v.GenericSchema<QueryV1QueryNodeType2> = v.partial(
  v.strictObject({
    type: QueryV1QueryNodeTypeSchema,
    children: v.array(v.lazy(() => QueryV1QueryNodeSchema)),
    blocks: v.array(MetastoreV1BlockMetaSchema),
  }),
)

export type QueryV1QueryNode = v.InferOutput<typeof QueryV1QueryNodeSchema>

export const QueryV1QueryPlanSchema = v.pipe(
  v.partial(v.strictObject({ root: QueryV1QueryNodeSchema })),
  v.description(
    'A query plan is represented by a directed acyclic graph (DAG),\n where each node is either a "merge" node or a "read" node.\n\n Merge nodes reference other nodes in the plan as their "children".\n Read nodes reference the blocks which contain the actual data to be processed.',
  ),
)

export type QueryV1QueryPlan = v.InferOutput<typeof QueryV1QueryPlanSchema>

export const QueryV1ExecutionStatsSchema = v.pipe(
  v.partial(
    v.strictObject({
      blocksRead: v.union([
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
      datasetsProcessed: v.union([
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
      blockExecutions: v.array(QueryV1BlockExecutionSchema),
      bytesFetched: v.pipe(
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
          'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
        ),
      ),
      processingDurationNs: v.pipe(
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
          'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
        ),
      ),
      backoffDurationNs: v.pipe(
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
          'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
        ),
      ),
      unaccountedDurationNs: v.pipe(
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
          'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
        ),
      ),
    }),
  ),
  v.description('ExecutionStats captures statistics for READ and MERGE node execution.'),
)

export type QueryV1ExecutionStats = v.InferOutput<typeof QueryV1ExecutionStatsSchema>

type QueryV1ExecutionNodeType = {
  type?: v.InferOutput<typeof QueryV1QueryNodeTypeSchema> | undefined
  executor?: string | undefined
  startTimeNs?: number | string | undefined
  endTimeNs?: number | string | undefined
  children?: QueryV1ExecutionNodeType[] | undefined
  stats?: v.InferOutput<typeof QueryV1ExecutionStatsSchema> | undefined
  error?: string | undefined
}

export const QueryV1ExecutionNodeSchema: v.GenericSchema<QueryV1ExecutionNodeType> = v.pipe(
  v.partial(
    v.strictObject({
      type: QueryV1QueryNodeTypeSchema,
      executor: v.string(),
      startTimeNs: v.union([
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
      endTimeNs: v.union([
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
      children: v.array(v.lazy(() => QueryV1ExecutionNodeSchema)),
      stats: QueryV1ExecutionStatsSchema,
      error: v.string(),
    }),
  ),
  v.description('ExecutionNode captures how a query plan node was actually executed.'),
)

export type QueryV1ExecutionNode = v.InferOutput<typeof QueryV1ExecutionNodeSchema>

export const QueryV1DiagnosticsSchema = v.pipe(
  v.partial(
    v.strictObject({
      queryPlan: QueryV1QueryPlanSchema,
      executionNode: QueryV1ExecutionNodeSchema,
    }),
  ),
  v.description('Diagnostic messages, events, statistics, analytics, etc.'),
)

export type QueryV1Diagnostics = v.InferOutput<typeof QueryV1DiagnosticsSchema>

export const QueryV1ExemplarSchema = v.partial(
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
      v.description('Milliseconds unix timestamp'),
    ),
    profileId: v.string(),
    spanId: v.string(),
    value: v.union([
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
    attributeRefs: v.array(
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

export type QueryV1Exemplar = v.InferOutput<typeof QueryV1ExemplarSchema>

export const QueryV1HeatmapPointSchema = v.partial(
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
    ),
    profileId: v.pipe(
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
        'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
      ),
    ),
    spanId: v.pipe(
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
      v.description('Span ID if this profile was split by span during ingestion'),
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
    ),
    attributeRefs: v.pipe(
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
      v.description('labels as references into AttributeTable'),
    ),
    traceId: v.pipe(v.string(), v.description('Trace ID associated with the span, if present.')),
  }),
)

export type QueryV1HeatmapPoint = v.InferOutput<typeof QueryV1HeatmapPointSchema>

export const TypesV1ExemplarTypeSchema = v.picklist([
  'EXEMPLAR_TYPE_UNSPECIFIED',
  'EXEMPLAR_TYPE_NONE',
  'EXEMPLAR_TYPE_INDIVIDUAL',
  'EXEMPLAR_TYPE_SPAN',
])

export type TypesV1ExemplarType = v.InferOutput<typeof TypesV1ExemplarTypeSchema>

export const QueryV1HeatmapQuerySchema = v.partial(
  v.strictObject({
    step: v.number(),
    groupBy: v.array(v.string()),
    queryType: QuerierV1HeatmapQueryTypeSchema,
    limit: v.union([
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
    exemplarType: TypesV1ExemplarTypeSchema,
  }),
)

export type QueryV1HeatmapQuery = v.InferOutput<typeof QueryV1HeatmapQuerySchema>

export const QueryV1HeatmapSeriesSchema = v.partial(
  v.strictObject({
    attributeRefs: v.array(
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
    points: v.pipe(
      v.array(QueryV1HeatmapPointSchema),
      v.description('Points are timestamp, then span_id, then porfile_id ordered'),
    ),
  }),
)

export type QueryV1HeatmapSeries = v.InferOutput<typeof QueryV1HeatmapSeriesSchema>

export const QueryV1HeatmapReportSchema = v.partial(
  v.strictObject({
    query: QueryV1HeatmapQuerySchema,
    heatmapSeries: v.array(QueryV1HeatmapSeriesSchema),
    attributeTable: QueryV1AttributeTableSchema,
  }),
)

export type QueryV1HeatmapReport = v.InferOutput<typeof QueryV1HeatmapReportSchema>

export const QueryV1InvokeOptionsSchema = v.partial(
  v.strictObject({
    sanitizeOnMerge: v.pipe(
      v.boolean(),
      v.description(
        'Query workers might not have access to the tenant\n overrides, therefore all the necessary options should\n be listed in the request explicitly.',
      ),
    ),
    collectDiagnostics: v.boolean(),
    finalize: v.pipe(
      v.boolean(),
      v.description(
        'Run final report processing after this invocation completes. Set only for\n the root invocation; child invocations must clear this flag.',
      ),
    ),
  }),
)

export type QueryV1InvokeOptions = v.InferOutput<typeof QueryV1InvokeOptionsSchema>

export const QueryV1QueryTypeSchema = v.picklist([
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
])

export type QueryV1QueryType = v.InferOutput<typeof QueryV1QueryTypeSchema>

export const QueryV1LabelNamesQuerySchema = v.partial(v.strictObject({}))

export type QueryV1LabelNamesQuery = v.InferOutput<typeof QueryV1LabelNamesQuerySchema>

export const QueryV1LabelValuesQuerySchema = v.partial(v.strictObject({ labelName: v.string() }))

export type QueryV1LabelValuesQuery = v.InferOutput<typeof QueryV1LabelValuesQuerySchema>

export const QueryV1SeriesLabelsQuerySchema = v.partial(
  v.strictObject({ labelNames: v.array(v.string()) }),
)

export type QueryV1SeriesLabelsQuery = v.InferOutput<typeof QueryV1SeriesLabelsQuerySchema>

export const QueryV1TimeSeriesQuerySchema = v.partial(
  v.strictObject({
    step: v.number(),
    groupBy: v.array(v.string()),
    limit: v.union([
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
    exemplarType: TypesV1ExemplarTypeSchema,
  }),
)

export type QueryV1TimeSeriesQuery = v.InferOutput<typeof QueryV1TimeSeriesQuerySchema>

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

export const QueryV1TreeQuerySchema = v.partial(
  v.strictObject({
    maxNodes: v.union([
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
    spanSelector: v.array(v.string()),
    stackTraceSelector: v.nullable(TypesV1StackTraceSelectorSchema),
    profileIdSelector: v.array(v.string()),
    fullSymbols: v.boolean(),
    traceIdSelector: v.array(v.string()),
  }),
)

export type QueryV1TreeQuery = v.InferOutput<typeof QueryV1TreeQuerySchema>

export const QueryV1PprofQuerySchema = v.partial(
  v.strictObject({
    maxNodes: v.union([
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
    stackTraceSelector: v.nullable(TypesV1StackTraceSelectorSchema),
    profileIdSelector: v.array(v.string()),
    spanSelector: v.array(v.string()),
    traceIdSelector: v.pipe(
      v.array(v.string()),
      v.description('TODO(kolesnikovae): Go PGO options.'),
    ),
  }),
)

export type QueryV1PprofQuery = v.InferOutput<typeof QueryV1PprofQuerySchema>

export const QueryV1ProfilePresenceQuerySchema = v.pipe(
  v.partial(v.strictObject({ profileIdSelector: v.array(v.string()) })),
  v.description(
    '(Experimental) ProfilePresenceQuery checks which of profile_id_selector are actually\n present in the queried data (matching the label selector and time range), without\n resolving symbols or building a merged profile.',
  ),
)

export type QueryV1ProfilePresenceQuery = v.InferOutput<typeof QueryV1ProfilePresenceQuerySchema>

export const QueryV1TimeSeriesAnalysisConfigSchema = v.partial(
  v.strictObject({
    baselineWindow: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of preceding observed points used to calculate the baseline.'),
    ),
    confirmationWindow: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of subsequent observed points used to classify an event.'),
    ),
    minimumSustainedPoints: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of elevated points required for an event to be sustained.'),
    ),
    minimumRelativeChange: v.pipe(
      v.number(),
      v.description('Minimum absolute fractional deviation from the baseline.'),
    ),
    scoreThreshold: v.pipe(
      v.number(),
      v.description('Minimum robust score, based on median absolute deviation.'),
    ),
    recoveryThresholdRatio: v.pipe(
      v.number(),
      v.description('Fraction of minimum_relative_change used to decide recovery.'),
    ),
    flatnessThreshold: v.pipe(
      v.number(),
      v.description('Maximum normalized range for a series to be considered flat.'),
    ),
  }),
)

export type QueryV1TimeSeriesAnalysisConfig = v.InferOutput<
  typeof QueryV1TimeSeriesAnalysisConfigSchema
>

export const QueryV1TimeSeriesAnalysisQuerySchema = v.partial(
  v.strictObject({
    step: v.number(),
    groupBy: v.array(v.string()),
    limit: v.union([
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
    config: QueryV1TimeSeriesAnalysisConfigSchema,
  }),
)

export type QueryV1TimeSeriesAnalysisQuery = v.InferOutput<
  typeof QueryV1TimeSeriesAnalysisQuerySchema
>

export const QueryV1QuerySchema = v.partial(
  v.strictObject({
    queryType: QueryV1QueryTypeSchema,
    labelNames: v.pipe(
      QueryV1LabelNamesQuerySchema,
      v.description(
        'Exactly one of the following fields should be set,\n depending on the query type.',
      ),
    ),
    labelValues: QueryV1LabelValuesQuerySchema,
    seriesLabels: QueryV1SeriesLabelsQuerySchema,
    timeSeries: QueryV1TimeSeriesQuerySchema,
    tree: QueryV1TreeQuerySchema,
    pprof: QueryV1PprofQuerySchema,
    heatmap: QueryV1HeatmapQuerySchema,
    timeSeriesCompact: QueryV1TimeSeriesQuerySchema,
    profilePresence: QueryV1ProfilePresenceQuerySchema,
    timeSeriesAnalysis: v.pipe(
      QueryV1TimeSeriesAnalysisQuerySchema,
      v.description('function_details\n call_graph\n top_table\n ...'),
    ),
  }),
)

export type QueryV1Query = v.InferOutput<typeof QueryV1QuerySchema>

export const QueryV1InvokeRequestSchema = v.partial(
  v.strictObject({
    tenant: v.array(v.string()),
    startTime: v.union([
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
    endTime: v.union([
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
    labelSelector: v.string(),
    query: v.array(QueryV1QuerySchema),
    queryPlan: QueryV1QueryPlanSchema,
    options: QueryV1InvokeOptionsSchema,
  }),
)

export type QueryV1InvokeRequest = v.InferOutput<typeof QueryV1InvokeRequestSchema>

export const QueryV1ReportTypeSchema = v.picklist([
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
])

export type QueryV1ReportType = v.InferOutput<typeof QueryV1ReportTypeSchema>

export const QueryV1LabelNamesReportSchema = v.partial(
  v.strictObject({ query: QueryV1LabelNamesQuerySchema, labelNames: v.array(v.string()) }),
)

export type QueryV1LabelNamesReport = v.InferOutput<typeof QueryV1LabelNamesReportSchema>

export const QueryV1LabelValuesReportSchema = v.partial(
  v.strictObject({ query: QueryV1LabelValuesQuerySchema, labelValues: v.array(v.string()) }),
)

export type QueryV1LabelValuesReport = v.InferOutput<typeof QueryV1LabelValuesReportSchema>

export const TypesV1LabelsSchema = v.partial(
  v.strictObject({
    labels: v.pipe(
      v.array(TypesV1LabelPairSchema),
      v.description('LabelPair is the key value pairs to identify the corresponding profile'),
    ),
  }),
)

export type TypesV1Labels = v.InferOutput<typeof TypesV1LabelsSchema>

export const QueryV1SeriesLabelsReportSchema = v.partial(
  v.strictObject({
    query: QueryV1SeriesLabelsQuerySchema,
    seriesLabels: v.array(TypesV1LabelsSchema),
  }),
)

export type QueryV1SeriesLabelsReport = v.InferOutput<typeof QueryV1SeriesLabelsReportSchema>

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

export const QueryV1TimeSeriesReportSchema = v.partial(
  v.strictObject({ query: QueryV1TimeSeriesQuerySchema, timeSeries: v.array(TypesV1SeriesSchema) }),
)

export type QueryV1TimeSeriesReport = v.InferOutput<typeof QueryV1TimeSeriesReportSchema>

export const QueryV1TreeSymbolsSchema = v.partial(
  v.strictObject({
    mappings: v.array(GoogleV1MappingSchema),
    locations: v.array(GoogleV1LocationSchema),
    functions: v.array(GoogleV1FunctionSchema),
    strings: v.array(v.string()),
    mappingHashes: v.array(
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
    locationHashes: v.array(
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
    functionHashes: v.array(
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
    stringHashes: v.array(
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

export type QueryV1TreeSymbols = v.InferOutput<typeof QueryV1TreeSymbolsSchema>

export const QueryV1TreeReportSchema = v.partial(
  v.strictObject({
    query: QueryV1TreeQuerySchema,
    tree: v.string(),
    symbols: v.nullable(QueryV1TreeSymbolsSchema),
  }),
)

export type QueryV1TreeReport = v.InferOutput<typeof QueryV1TreeReportSchema>

export const QueryV1PprofReportSchema = v.partial(
  v.strictObject({ query: QueryV1PprofQuerySchema, pprof: v.string() }),
)

export type QueryV1PprofReport = v.InferOutput<typeof QueryV1PprofReportSchema>

export const QueryV1PointSchema = v.partial(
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
    annotationRefs: v.pipe(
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
      v.description('Annotations as references into AttributeTable'),
    ),
    exemplars: v.pipe(
      v.array(QueryV1ExemplarSchema),
      v.description(
        'Exemplars are samples of individual profiles that contributed to this aggregated point',
      ),
    ),
  }),
)

export type QueryV1Point = v.InferOutput<typeof QueryV1PointSchema>

export const QueryV1SeriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      attributeRefs: v.pipe(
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
          'References to label key-value pairs in the AttributeTable that identify this series.',
        ),
      ),
      points: v.pipe(
        v.array(QueryV1PointSchema),
        v.description(
          'Time series data points. Each point may contain exemplars with their own attribute_refs.',
        ),
      ),
    }),
  ),
  v.description(
    'Series represents a time series with optimized label storage using attribute references.',
  ),
)

export type QueryV1Series = v.InferOutput<typeof QueryV1SeriesSchema>

export const QueryV1TimeSeriesCompactReportSchema = v.partial(
  v.strictObject({
    query: QueryV1TimeSeriesQuerySchema,
    timeSeries: v.array(QueryV1SeriesSchema),
    attributeTable: QueryV1AttributeTableSchema,
  }),
)

export type QueryV1TimeSeriesCompactReport = v.InferOutput<
  typeof QueryV1TimeSeriesCompactReportSchema
>

export const QueryV1ProfilePresenceEntrySchema = v.partial(
  v.strictObject({
    profileId: v.string(),
    labels: v.pipe(
      v.array(TypesV1LabelPairSchema),
      v.description(
        "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      ),
    ),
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
    ),
  }),
)

export type QueryV1ProfilePresenceEntry = v.InferOutput<typeof QueryV1ProfilePresenceEntrySchema>

export const QueryV1ProfilePresenceReportSchema = v.partial(
  v.strictObject({
    query: QueryV1ProfilePresenceQuerySchema,
    profiles: v.pipe(
      v.array(QueryV1ProfilePresenceEntrySchema),
      v.description(
        'The subset of query.profile_id_selector found present, one entry per profile.',
      ),
    ),
  }),
)

export type QueryV1ProfilePresenceReport = v.InferOutput<typeof QueryV1ProfilePresenceReportSchema>

export const QueryV1TimeSeriesAnalysisReportSchema = v.partial(
  v.strictObject({
    query: QueryV1TimeSeriesAnalysisQuerySchema,
    timeSeries: v.pipe(
      v.array(TypesV1SeriesSchema),
      v.description(
        'Intermediate series retained so parent query-plan nodes can merge and\n analyze the complete series.',
      ),
    ),
    events: v.array(QuerierV1TimeSeriesAnomalySchema),
  }),
)

export type QueryV1TimeSeriesAnalysisReport = v.InferOutput<
  typeof QueryV1TimeSeriesAnalysisReportSchema
>

export const QueryV1ReportSchema = v.partial(
  v.strictObject({
    reportType: QueryV1ReportTypeSchema,
    labelNames: v.pipe(
      QueryV1LabelNamesReportSchema,
      v.description(
        'Exactly one of the following fields should be set,\n depending on the report type.',
      ),
    ),
    labelValues: QueryV1LabelValuesReportSchema,
    seriesLabels: QueryV1SeriesLabelsReportSchema,
    timeSeries: QueryV1TimeSeriesReportSchema,
    tree: QueryV1TreeReportSchema,
    pprof: QueryV1PprofReportSchema,
    heatmap: QueryV1HeatmapReportSchema,
    timeSeriesCompact: QueryV1TimeSeriesCompactReportSchema,
    profilePresence: QueryV1ProfilePresenceReportSchema,
    timeSeriesAnalysis: QueryV1TimeSeriesAnalysisReportSchema,
  }),
)

export type QueryV1Report = v.InferOutput<typeof QueryV1ReportSchema>

export const QueryV1InvokeResponseSchema = v.partial(
  v.strictObject({ reports: v.array(QueryV1ReportSchema), diagnostics: QueryV1DiagnosticsSchema }),
)

export type QueryV1InvokeResponse = v.InferOutput<typeof QueryV1InvokeResponseSchema>

export const QueryV1QueryRequestSchema = v.partial(
  v.strictObject({
    startTime: v.union([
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
    endTime: v.union([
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
    labelSelector: v.string(),
    query: v.array(QueryV1QuerySchema),
  }),
)

export type QueryV1QueryRequest = v.InferOutput<typeof QueryV1QueryRequestSchema>

export const QueryV1QueryResponseSchema = v.partial(
  v.strictObject({ reports: v.array(QueryV1ReportSchema) }),
)

export type QueryV1QueryResponse = v.InferOutput<typeof QueryV1QueryResponseSchema>

export const postQueryV1QueryBackendServiceInvokeHandler = defineHandler({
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
  json: QueryV1InvokeRequestSchema,
  response: QueryV1InvokeResponseSchema,
})

export const postQueryV1QueryFrontendServiceQueryHandler = defineHandler({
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
  json: QueryV1QueryRequestSchema,
  response: QueryV1QueryResponseSchema,
})
