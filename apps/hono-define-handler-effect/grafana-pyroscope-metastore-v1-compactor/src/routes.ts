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

export const MetastoreV1BlockDeletionSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    blockId: Schema.optionalKey(Schema.String),
    tenant: Schema.optionalKey(Schema.String),
    shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    compactionLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    blockMinTime: Schema.optionalKey(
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
      ]).annotate({ description: 'Full block bounds in Unix nanoseconds.' }),
    ),
    blockMaxTime: Schema.optionalKey(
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
    matchedMinTime: Schema.optionalKey(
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
        description: 'Matched dataset bounds in Unix nanoseconds, potentially outside the request.',
      }),
    ),
    matchedMaxTime: Schema.optionalKey(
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
    fullBlockPlanned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True when all service datasets match and the whole block will be removed.',
      }),
    ),
    matchedDatasetsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    remainingDatasetsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    matchedServices: Schema.optionalKey(Schema.Array(Schema.String)),
    matchedBytes: Schema.optionalKey(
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
        description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'blockId',
        'tenant',
        'shard',
        'compactionLevel',
        'blockMinTime',
        'blockMaxTime',
        'matchedMinTime',
        'matchedMaxTime',
        'fullBlockPlanned',
        'matchedDatasetsCount',
        'remainingDatasetsCount',
        'matchedServices',
        'matchedBytes',
      ].includes(key),
    ),
  ),
)

export type MetastoreV1BlockDeletionSummary = Schema.Schema.Type<
  typeof MetastoreV1BlockDeletionSummarySchema
>

export const MetastoreV1BlockListSchema = Schema.StructWithRest(
  Schema.Struct({
    tenant: Schema.optionalKey(Schema.String),
    shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    blocks: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['tenant', 'shard', 'blocks'].includes(key)),
  ),
)

export type MetastoreV1BlockList = Schema.Schema.Type<typeof MetastoreV1BlockListSchema>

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
).check(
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

export type MetastoreV1BlockMeta = Schema.Schema.Type<typeof MetastoreV1BlockMetaSchema>

export const MetastoreV1BlockTombstonesSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tenant: Schema.optionalKey(Schema.String),
    compactionLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    blocks: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'shard', 'tenant', 'compactionLevel', 'blocks'].includes(key),
    ),
  ),
)

export type MetastoreV1BlockTombstones = Schema.Schema.Type<typeof MetastoreV1BlockTombstonesSchema>

export const MetastoreV1CompactedBlocksSchema = Schema.StructWithRest(
  Schema.Struct({
    sourceBlocks: Schema.optionalKey(MetastoreV1BlockListSchema),
    newBlocks: Schema.optionalKey(Schema.Array(MetastoreV1BlockMetaSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sourceBlocks', 'newBlocks'].includes(key)),
  ),
)

export type MetastoreV1CompactedBlocks = Schema.Schema.Type<typeof MetastoreV1CompactedBlocksSchema>

export const MetastoreV1ShardTombstoneSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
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
      ]).annotate({ description: 'Lower time boundary. Unix epoch in nanoseconds.' }),
    ),
    duration: Schema.optionalKey(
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
    tenant: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'timestamp', 'duration', 'shard', 'tenant'].includes(key),
    ),
  ),
)

export type MetastoreV1ShardTombstone = Schema.Schema.Type<typeof MetastoreV1ShardTombstoneSchema>

export const MetastoreV1TombstonesSchema = Schema.StructWithRest(
  Schema.Struct({
    blocks: Schema.optionalKey(MetastoreV1BlockTombstonesSchema),
    shard: Schema.optionalKey(MetastoreV1ShardTombstoneSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['blocks', 'shard'].includes(key)),
    ),
  )
  .annotate({
    description: 'Tombstones represent objects removed from the index but still stored.',
  })

export type MetastoreV1Tombstones = Schema.Schema.Type<typeof MetastoreV1TombstonesSchema>

export const MetastoreV1DeleteFilterSchema = Schema.StructWithRest(
  Schema.Struct({ serviceNameRegex: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['serviceNameRegex'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Go/RE2 regular expression, matched against the entire dataset service_name.\n An empty regex matches only an empty service name, not all services.\n Use ".*" to match all services. Datasets without a service name are skipped.',
  })

export type MetastoreV1DeleteFilter = Schema.Schema.Type<typeof MetastoreV1DeleteFilterSchema>

export const MetastoreV1CompactionJobSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tenant: Schema.optionalKey(Schema.String),
    compactionLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sourceBlocks: Schema.optionalKey(Schema.Array(Schema.String)),
    tombstones: Schema.optionalKey(Schema.Array(MetastoreV1TombstonesSchema)),
    deleteFilter: Schema.optionalKey(MetastoreV1DeleteFilterSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'shard',
        'tenant',
        'compactionLevel',
        'sourceBlocks',
        'tombstones',
        'deleteFilter',
      ].includes(key),
    ),
  ),
)

export type MetastoreV1CompactionJob = Schema.Schema.Type<typeof MetastoreV1CompactionJobSchema>

export const MetastoreV1CompactionJobAssignmentSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    token: Schema.optionalKey(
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
    leaseExpiresAt: Schema.optionalKey(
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
    Object.keys(input).every((key) => ['name', 'token', 'leaseExpiresAt'].includes(key)),
  ),
)

export type MetastoreV1CompactionJobAssignment = Schema.Schema.Type<
  typeof MetastoreV1CompactionJobAssignmentSchema
>

export const MetastoreV1CompactionJobStatusSchema = Schema.Literals([
  'COMPACTION_STATUS_UNSPECIFIED',
  'COMPACTION_STATUS_IN_PROGRESS',
  'COMPACTION_STATUS_SUCCESS',
])

export type MetastoreV1CompactionJobStatus = Schema.Schema.Type<
  typeof MetastoreV1CompactionJobStatusSchema
>

export const MetastoreV1CompactionJobInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    job: Schema.optionalKey(MetastoreV1CompactionJobSchema),
    status: Schema.optionalKey(MetastoreV1CompactionJobStatusSchema),
    addedAt: Schema.optionalKey(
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
      ]).annotate({ description: 'Unix nanoseconds.' }),
    ),
    leaseExpiresAt: Schema.optionalKey(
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
      ]).annotate({ description: 'Unix nanoseconds; zero when not leased.' }),
    ),
    failures: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['job', 'status', 'addedAt', 'leaseExpiresAt', 'failures'].includes(key),
    ),
  ),
)

export type MetastoreV1CompactionJobInfo = Schema.Schema.Type<
  typeof MetastoreV1CompactionJobInfoSchema
>

export const MetastoreV1CompactionJobStatusUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    token: Schema.optionalKey(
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
    status: Schema.optionalKey(MetastoreV1CompactionJobStatusSchema),
    compactedBlocks: Schema.optionalKey(
      MetastoreV1CompactedBlocksSchema.annotate({
        description: 'Only present if the job completed successfully.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'token', 'status', 'compactedBlocks'].includes(key)),
  ),
)

export type MetastoreV1CompactionJobStatusUpdate = Schema.Schema.Type<
  typeof MetastoreV1CompactionJobStatusUpdateSchema
>

export const MetastoreV1DeleteDatasetsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    tenant: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required, non-blank tenant. Cross-tenant deletion is not supported.',
      }),
    ),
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
      ]).annotate({
        description:
          'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
      }),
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
    filter: Schema.optionalKey(
      MetastoreV1DeleteFilterSchema.annotate({ description: 'Required selection filter.' }),
    ),
    dryRun: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Report planned work without scheduling jobs or changing state.',
      }),
    ),
    minCompactionLevel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Minimum compaction level of blocks to consider (0 by default).\n Note that L0 multi-tenant segments are never eligible.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['tenant', 'minTime', 'maxTime', 'filter', 'dryRun', 'minCompactionLevel'].includes(key),
    ),
  ),
)

export type MetastoreV1DeleteDatasetsRequest = Schema.Schema.Type<
  typeof MetastoreV1DeleteDatasetsRequestSchema
>

export const MetastoreV1DeleteDatasetsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    dryRun: Schema.optionalKey(Schema.Boolean),
    matchedBlocksCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    plannedFullBlockDeletionsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    plannedBlockRewritesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    matchedDatasetsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    matchedBytes: Schema.optionalKey(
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
        description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
      }),
    ),
    effectiveMatchedMinTime: Schema.optionalKey(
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
        description: 'Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.',
      }),
    ),
    effectiveMatchedMaxTime: Schema.optionalKey(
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
    blocks: Schema.optionalKey(Schema.Array(MetastoreV1BlockDeletionSummarySchema)),
    scheduledJobNames: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Non-dry-run jobs are asynchronous; this is not a completion acknowledgement.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dryRun',
          'matchedBlocksCount',
          'plannedFullBlockDeletionsCount',
          'plannedBlockRewritesCount',
          'matchedDatasetsCount',
          'matchedBytes',
          'effectiveMatchedMinTime',
          'effectiveMatchedMaxTime',
          'blocks',
          'scheduledJobNames',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Impact plan, not a completion acknowledgement. Counts describe selected work\n for both dry runs and scheduled deletions. Only single-tenant compacted blocks\n are eligible; L0/multi-tenant blocks and already tombstoned blocks are skipped.',
  })

export type MetastoreV1DeleteDatasetsResponse = Schema.Schema.Type<
  typeof MetastoreV1DeleteDatasetsResponseSchema
>

export const MetastoreV1ListCompactionJobsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    tenant: Schema.optionalKey(
      Schema.String.annotate({ description: 'Empty selects all tenants.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tenant'].includes(key))))

export type MetastoreV1ListCompactionJobsRequest = Schema.Schema.Type<
  typeof MetastoreV1ListCompactionJobsRequestSchema
>

export const MetastoreV1ListCompactionJobsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ jobs: Schema.optionalKey(Schema.Array(MetastoreV1CompactionJobInfoSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['jobs'].includes(key))))

export type MetastoreV1ListCompactionJobsResponse = Schema.Schema.Type<
  typeof MetastoreV1ListCompactionJobsResponseSchema
>

export const MetastoreV1PollCompactionJobsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    statusUpdates: Schema.optionalKey(Schema.Array(MetastoreV1CompactionJobStatusUpdateSchema)),
    jobCapacity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'How many new jobs a worker can be assigned to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['statusUpdates', 'jobCapacity'].includes(key)),
  ),
)

export type MetastoreV1PollCompactionJobsRequest = Schema.Schema.Type<
  typeof MetastoreV1PollCompactionJobsRequestSchema
>

export const MetastoreV1PollCompactionJobsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    compactionJobs: Schema.optionalKey(Schema.Array(MetastoreV1CompactionJobSchema)),
    assignments: Schema.optionalKey(Schema.Array(MetastoreV1CompactionJobAssignmentSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['compactionJobs', 'assignments'].includes(key)),
  ),
)

export type MetastoreV1PollCompactionJobsResponse = Schema.Schema.Type<
  typeof MetastoreV1PollCompactionJobsResponseSchema
>

export const postMetastoreV1CompactionServiceDeleteDatasetsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(MetastoreV1DeleteDatasetsRequestSchema),
  response: Schema.toStandardSchemaV1(MetastoreV1DeleteDatasetsResponseSchema),
})

export const postMetastoreV1CompactionServiceListCompactionJobsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(MetastoreV1ListCompactionJobsRequestSchema),
  response: Schema.toStandardSchemaV1(MetastoreV1ListCompactionJobsResponseSchema),
})

export const postMetastoreV1CompactionServicePollCompactionJobsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(MetastoreV1PollCompactionJobsRequestSchema),
  response: Schema.toStandardSchemaV1(MetastoreV1PollCompactionJobsResponseSchema),
})
