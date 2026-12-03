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

export const IngesterV1BlockHintsSchema = Schema.StructWithRest(
  Schema.Struct({
    ulids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The ULID of blocks to query' }),
    ),
    deduplication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When all blocks are compacted, there is no effect of the replication factor, hence we do not need to run deduplication.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ulids', 'deduplication'].includes(key)),
  ),
)

export type IngesterV1BlockHints = Schema.Schema.Type<typeof IngesterV1BlockHintsSchema>

export const IngesterV1BlockMetadataRequestSchema = Schema.StructWithRest(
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
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['start', 'end'].includes(key))),
)

export type IngesterV1BlockMetadataRequest = Schema.Schema.Type<
  typeof IngesterV1BlockMetadataRequestSchema
>

export const TypesV1BlockCompactionSchema = Schema.StructWithRest(
  Schema.Struct({
    level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sources: Schema.optionalKey(Schema.Array(Schema.String)),
    parents: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['level', 'sources', 'parents'].includes(key)),
  ),
)

export type TypesV1BlockCompaction = Schema.Schema.Type<typeof TypesV1BlockCompactionSchema>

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

export const TypesV1BlockInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    ulid: Schema.optionalKey(Schema.String),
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
    compaction: Schema.optionalKey(TypesV1BlockCompactionSchema),
    labels: Schema.optionalKey(Schema.Array(TypesV1LabelPairSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ulid', 'minTime', 'maxTime', 'compaction', 'labels'].includes(key),
    ),
  ),
)

export type TypesV1BlockInfo = Schema.Schema.Type<typeof TypesV1BlockInfoSchema>

export const IngesterV1BlockMetadataResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    blocks: Schema.optionalKey(
      Schema.Array(TypesV1BlockInfoSchema).annotate({
        description: 'Blocks that are present on the instance for the start to end period',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['blocks'].includes(key))))

export type IngesterV1BlockMetadataResponse = Schema.Schema.Type<
  typeof IngesterV1BlockMetadataResponseSchema
>

export const IngesterV1BlockStatsSchema = Schema.StructWithRest(
  Schema.Struct({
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

export type IngesterV1BlockStats = Schema.Schema.Type<typeof IngesterV1BlockStatsSchema>

export const IngesterV1FlushRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type IngesterV1FlushRequest = Schema.Schema.Type<typeof IngesterV1FlushRequestSchema>

export const IngesterV1FlushResponseSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type IngesterV1FlushResponse = Schema.Schema.Type<typeof IngesterV1FlushResponseSchema>

export const IngesterV1GetBlockStatsRequestSchema = Schema.StructWithRest(
  Schema.Struct({ ulids: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ulids'].includes(key))))

export type IngesterV1GetBlockStatsRequest = Schema.Schema.Type<
  typeof IngesterV1GetBlockStatsRequestSchema
>

export const IngesterV1GetBlockStatsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ blockStats: Schema.optionalKey(Schema.Array(IngesterV1BlockStatsSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['blockStats'].includes(key))),
)

export type IngesterV1GetBlockStatsResponse = Schema.Schema.Type<
  typeof IngesterV1GetBlockStatsResponseSchema
>

export const IngesterV1HintsSchema = Schema.StructWithRest(
  Schema.Struct({ block: Schema.optionalKey(IngesterV1BlockHintsSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['block'].includes(key))))
  .annotate({ description: 'Hints are used to propagate information about querying' })

export type IngesterV1Hints = Schema.Schema.Type<typeof IngesterV1HintsSchema>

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

export const TypesV1TimeSeriesAggregationTypeSchema = Schema.Literals([
  'TIME_SERIES_AGGREGATION_TYPE_SUM',
  'TIME_SERIES_AGGREGATION_TYPE_AVERAGE',
])

export type TypesV1TimeSeriesAggregationType = Schema.Schema.Type<
  typeof TypesV1TimeSeriesAggregationTypeSchema
>

export const IngesterV1SelectProfilesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    labelSelector: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(TypesV1ProfileTypeSchema),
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
    hints: Schema.optionalKey(
      Schema.NullOr(IngesterV1HintsSchema).annotate({
        description: 'Optional: Hints for querying',
      }),
    ),
    aggregation: Schema.optionalKey(
      Schema.NullOr(TypesV1TimeSeriesAggregationTypeSchema).annotate({
        description: 'Optional: Aggregation',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['labelSelector', 'type', 'start', 'end', 'hints', 'aggregation'].includes(key),
    ),
  ),
)

export type IngesterV1SelectProfilesRequest = Schema.Schema.Type<
  typeof IngesterV1SelectProfilesRequestSchema
>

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

export const IngesterV1MergeProfilesLabelsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    request: Schema.optionalKey(
      IngesterV1SelectProfilesRequestSchema.annotate({
        description:
          'The client starts the stream with a request containing the profile type and the labels.',
      }),
    ),
    by: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The labels to merge by' }),
    ),
    stackTraceSelector: Schema.optionalKey(
      Schema.NullOr(TypesV1StackTraceSelectorSchema).annotate({
        description: 'Select stack traces that match the provided selector.',
      }),
    ),
    profiles: Schema.optionalKey(
      Schema.Array(Schema.Boolean).annotate({
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['request', 'by', 'stackTraceSelector', 'profiles'].includes(key),
    ),
  ),
)

export type IngesterV1MergeProfilesLabelsRequest = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesLabelsRequestSchema
>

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

export const IngesterV1SeriesProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    labelIndex: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The labels index of the series',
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
      ]).annotate({ description: 'timestamp in milliseconds' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['labelIndex', 'timestamp'].includes(key)),
  ),
)

export type IngesterV1SeriesProfile = Schema.Schema.Type<typeof IngesterV1SeriesProfileSchema>

export const IngesterV1ProfileSetsSchema = Schema.StructWithRest(
  Schema.Struct({
    labelsSets: Schema.optionalKey(
      Schema.Array(TypesV1LabelsSchema).annotate({
        description: 'DEPRECATED: Use fingerprints instead.',
      }),
    ),
    profiles: Schema.optionalKey(Schema.Array(IngesterV1SeriesProfileSchema)),
    fingerprints: Schema.optionalKey(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['labelsSets', 'profiles', 'fingerprints'].includes(key)),
  ),
)

export type IngesterV1ProfileSets = Schema.Schema.Type<typeof IngesterV1ProfileSetsSchema>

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

export const IngesterV1MergeProfilesLabelsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    selectedProfiles: Schema.optionalKey(
      IngesterV1ProfileSetsSchema.annotate({
        description:
          'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      }),
    ),
    series: Schema.optionalKey(
      Schema.Array(TypesV1SeriesSchema).annotate({
        description: 'The list of series for the profile with their respective value',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['selectedProfiles', 'series'].includes(key)),
  ),
)

export type IngesterV1MergeProfilesLabelsResponse = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesLabelsResponseSchema
>

export const IngesterV1MergeProfilesPprofRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    request: Schema.optionalKey(
      IngesterV1SelectProfilesRequestSchema.annotate({
        description:
          'The client starts the stream with a request containing the profile type and the labels.',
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
      ).annotate({ description: 'Max nodes in the resulting profile.' }),
    ),
    stackTraceSelector: Schema.optionalKey(
      Schema.NullOr(TypesV1StackTraceSelectorSchema).annotate({
        description: 'Select stack traces that match the provided selector.',
      }),
    ),
    profiles: Schema.optionalKey(
      Schema.Array(Schema.Boolean).annotate({
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['request', 'maxNodes', 'stackTraceSelector', 'profiles'].includes(key),
    ),
  ),
)

export type IngesterV1MergeProfilesPprofRequest = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesPprofRequestSchema
>

export const IngesterV1MergeProfilesPprofResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    selectedProfiles: Schema.optionalKey(
      IngesterV1ProfileSetsSchema.annotate({
        description:
          'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      }),
    ),
    result: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merge result in the pprof format.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['selectedProfiles', 'result'].includes(key)),
  ),
)

export type IngesterV1MergeProfilesPprofResponse = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesPprofResponseSchema
>

export const IngesterV1MergeProfilesStacktracesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    request: Schema.optionalKey(
      IngesterV1SelectProfilesRequestSchema.annotate({
        description:
          'The client starts the stream with a request containing the profile type and the labels.',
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
      ).annotate({ description: 'Max nodes in the resulting tree.' }),
    ),
    profiles: Schema.optionalKey(
      Schema.Array(Schema.Boolean).annotate({
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['request', 'maxNodes', 'profiles'].includes(key)),
  ),
)

export type IngesterV1MergeProfilesStacktracesRequest = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesStacktracesRequestSchema
>

export const IngesterV1StacktracesMergeFormatSchema = Schema.Literals([
  'MERGE_FORMAT_UNSPECIFIED',
  'MERGE_FORMAT_STACKTRACES',
  'MERGE_FORMAT_TREE',
])

export type IngesterV1StacktracesMergeFormat = Schema.Schema.Type<
  typeof IngesterV1StacktracesMergeFormatSchema
>

export const IngesterV1StacktraceSampleSchema = Schema.StructWithRest(
  Schema.Struct({
    functionIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['functionIds', 'value'].includes(key)),
  ),
)

export type IngesterV1StacktraceSample = Schema.Schema.Type<typeof IngesterV1StacktraceSampleSchema>

export const IngesterV1MergeProfilesStacktracesResultSchema = Schema.StructWithRest(
  Schema.Struct({
    format: Schema.optionalKey(IngesterV1StacktracesMergeFormatSchema),
    stacktraces: Schema.optionalKey(
      Schema.Array(IngesterV1StacktraceSampleSchema).annotate({
        description: 'The list of stracktraces with their respective value',
      }),
    ),
    functionNames: Schema.optionalKey(Schema.Array(Schema.String)),
    treeBytes: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merge result marshaled to pyroscope tree bytes.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['format', 'stacktraces', 'functionNames', 'treeBytes'].includes(key),
    ),
  ),
)

export type IngesterV1MergeProfilesStacktracesResult = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesStacktracesResultSchema
>

export const IngesterV1MergeProfilesStacktracesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    selectedProfiles: Schema.optionalKey(
      IngesterV1ProfileSetsSchema.annotate({
        description:
          'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      }),
    ),
    result: Schema.optionalKey(
      IngesterV1MergeProfilesStacktracesResultSchema.annotate({
        description: 'The list of stracktraces for the profile with their respective value',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['selectedProfiles', 'result'].includes(key)),
  ),
)

export type IngesterV1MergeProfilesStacktracesResponse = Schema.Schema.Type<
  typeof IngesterV1MergeProfilesStacktracesResponseSchema
>

export const IngesterV1SelectSpanProfileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    labelSelector: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(TypesV1ProfileTypeSchema),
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
    spanSelector: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of span identifiers.' }),
    ),
    hints: Schema.optionalKey(
      Schema.NullOr(IngesterV1HintsSchema).annotate({
        description: 'Optional: Hints for querying',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['labelSelector', 'type', 'start', 'end', 'spanSelector', 'hints'].includes(key),
    ),
  ),
)

export type IngesterV1SelectSpanProfileRequest = Schema.Schema.Type<
  typeof IngesterV1SelectSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    request: Schema.optionalKey(
      IngesterV1SelectSpanProfileRequestSchema.annotate({
        description:
          'The client starts the stream with a request containing the profile type and the labels.',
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
      ).annotate({ description: 'Max nodes in the resulting tree.' }),
    ),
    profiles: Schema.optionalKey(
      Schema.Array(Schema.Boolean).annotate({
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['request', 'maxNodes', 'profiles'].includes(key)),
  ),
)

export type IngesterV1MergeSpanProfileRequest = Schema.Schema.Type<
  typeof IngesterV1MergeSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileResultSchema = Schema.StructWithRest(
  Schema.Struct({ treeBytes: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['treeBytes'].includes(key))),
)

export type IngesterV1MergeSpanProfileResult = Schema.Schema.Type<
  typeof IngesterV1MergeSpanProfileResultSchema
>

export const IngesterV1MergeSpanProfileResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    selectedProfiles: Schema.optionalKey(
      IngesterV1ProfileSetsSchema.annotate({
        description:
          'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      }),
    ),
    result: Schema.optionalKey(
      IngesterV1MergeSpanProfileResultSchema.annotate({
        description: 'The list of stracktraces for the profile with their respective value',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['selectedProfiles', 'result'].includes(key)),
  ),
)

export type IngesterV1MergeSpanProfileResponse = Schema.Schema.Type<
  typeof IngesterV1MergeSpanProfileResponseSchema
>

export const IngesterV1ProfileTypesRequestSchema = Schema.StructWithRest(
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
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
      ]).annotate({ description: 'Milliseconds since epoch.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['start', 'end'].includes(key))),
)

export type IngesterV1ProfileTypesRequest = Schema.Schema.Type<
  typeof IngesterV1ProfileTypesRequestSchema
>

export const IngesterV1ProfileTypesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ profileTypes: Schema.optionalKey(Schema.Array(TypesV1ProfileTypeSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileTypes'].includes(key))),
)

export type IngesterV1ProfileTypesResponse = Schema.Schema.Type<
  typeof IngesterV1ProfileTypesResponseSchema
>

export const IngesterV1SeriesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    matchers: Schema.optionalKey(Schema.Array(Schema.String)),
    labelNames: Schema.optionalKey(Schema.Array(Schema.String)),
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
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['matchers', 'labelNames', 'start', 'end'].includes(key)),
  ),
)

export type IngesterV1SeriesRequest = Schema.Schema.Type<typeof IngesterV1SeriesRequestSchema>

export const IngesterV1SeriesResponseSchema = Schema.StructWithRest(
  Schema.Struct({ labelsSet: Schema.optionalKey(Schema.Array(TypesV1LabelsSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['labelsSet'].includes(key))),
)

export type IngesterV1SeriesResponse = Schema.Schema.Type<typeof IngesterV1SeriesResponseSchema>

export const PushV1RawSampleSchema = Schema.StructWithRest(
  Schema.Struct({
    rawProfile: Schema.optionalKey(
      Schema.String.annotate({
        description: 'raw_profile is the set of bytes of the pprof profile',
        jsonSchemaExamples: ['PROFILE_BASE64'],
      }),
    ),
    ID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'UUID of the profile',
        jsonSchemaExamples: ['734FD599-6865-419E-9475-932762D8F469'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rawProfile', 'ID'].includes(key)),
    ),
  )
  .annotate({ description: 'RawSample is the set of bytes that correspond to a pprof profile' })

export type PushV1RawSample = Schema.Schema.Type<typeof PushV1RawSampleSchema>

export const PushV1RawProfileSeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    labels: Schema.optionalKey(
      Schema.Array(TypesV1LabelPairSchema).annotate({
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
    samples: Schema.optionalKey(
      Schema.Array(PushV1RawSampleSchema).annotate({
        description: 'samples are the set of profile bytes',
      }),
    ),
    annotations: Schema.optionalKey(
      Schema.Array(TypesV1ProfileAnnotationSchema).annotate({
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['labels', 'samples', 'annotations'].includes(key)),
    ),
  )
  .annotate({
    description: 'RawProfileSeries represents the pprof profile and its associated labels',
  })

export type PushV1RawProfileSeries = Schema.Schema.Type<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    series: Schema.optionalKey(
      Schema.Array(PushV1RawProfileSeriesSchema).annotate({
        description: 'series is a set raw pprof profiles and accompanying labels',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['series'].includes(key))))
  .annotate({ description: 'WriteRawRequest writes a pprof profile' })

export type PushV1PushRequest = Schema.Schema.Type<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type PushV1PushResponse = Schema.Schema.Type<typeof PushV1PushResponseSchema>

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

export const postIngesterV1IngesterServiceBlockMetadataHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(IngesterV1BlockMetadataRequestSchema),
  response: Schema.toStandardSchemaV1(IngesterV1BlockMetadataResponseSchema),
})

export const postIngesterV1IngesterServiceFlushHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(IngesterV1FlushRequestSchema),
  response: Schema.toStandardSchemaV1(IngesterV1FlushResponseSchema),
})

export const postIngesterV1IngesterServiceGetBlockStatsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(IngesterV1GetBlockStatsRequestSchema),
  response: Schema.toStandardSchemaV1(IngesterV1GetBlockStatsResponseSchema),
})

export const postIngesterV1IngesterServiceGetProfileStatsHandler = defineHandler({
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

export const postIngesterV1IngesterServiceLabelNamesHandler = defineHandler({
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

export const postIngesterV1IngesterServiceLabelValuesHandler = defineHandler({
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

export const postIngesterV1IngesterServiceProfileTypesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(IngesterV1ProfileTypesRequestSchema),
  response: Schema.toStandardSchemaV1(IngesterV1ProfileTypesResponseSchema),
})

export const postIngesterV1IngesterServicePushHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PushV1PushRequestSchema),
  response: Schema.toStandardSchemaV1(PushV1PushResponseSchema),
})

export const postIngesterV1IngesterServiceSeriesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(IngesterV1SeriesRequestSchema),
  response: Schema.toStandardSchemaV1(IngesterV1SeriesResponseSchema),
})
