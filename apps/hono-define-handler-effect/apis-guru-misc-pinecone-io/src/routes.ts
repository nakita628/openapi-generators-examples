import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CollectionNameSchema = Schema.String.annotate({
  description: 'The unique name of a collection.',
  jsonSchemaExamples: ['example'],
})

export type CollectionName = Schema.Schema.Type<typeof CollectionNameSchema>

export const CollectionStateSchema = Schema.String.annotate({
  description: 'The current status of a collection.',
  jsonSchemaExamples: ['Ready'],
})

export type CollectionState = Schema.Schema.Type<typeof CollectionStateSchema>

export const CollectionSchema = Schema.Struct({
  name: CollectionNameSchema,
  size: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [3590359] }),
  status: CollectionStateSchema,
})

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const IndexNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 45, {
    expected: 'a string of at most 45 characters',
  }),
).annotate({ description: 'The unique name of an index.', jsonSchemaExamples: ['example'] })

export type IndexName = Schema.Schema.Type<typeof IndexNameSchema>

export const CollectionDefinitionSchema = Schema.Struct({
  name: CollectionNameSchema,
  source: IndexNameSchema,
})

export type CollectionDefinition = Schema.Schema.Type<typeof CollectionDefinitionSchema>

export const CollectionsListSchema = Schema.Array(CollectionNameSchema)

export type CollectionsList = Schema.Schema.Type<typeof CollectionsListSchema>

export const VectorFilterSchema = Schema.Unknown.annotate({
  description:
    'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
  jsonSchemaExamples: [{ hello: ['alpha', 'bravo'] }],
})

export type VectorFilter = Schema.Schema.Type<typeof VectorFilterSchema>

export const VectorIdSchema = Schema.String.annotate({
  description: 'The unique ID of a vector',
  jsonSchemaExamples: ['vector-0'],
})

export type VectorId = Schema.Schema.Type<typeof VectorIdSchema>

export const NamespaceNameSchema = Schema.String.annotate({
  description: 'An index namespace name',
  jsonSchemaExamples: ['namespace-0'],
})

export type NamespaceName = Schema.Schema.Type<typeof NamespaceNameSchema>

export const DeleteRequestSchema = Schema.Struct({
  deleteAll: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  filter: Schema.optionalKey(VectorFilterSchema),
  ids: Schema.optionalKey(Schema.Array(VectorIdSchema)),
  namespace: Schema.optionalKey(NamespaceNameSchema),
})

export type DeleteRequest = Schema.Schema.Type<typeof DeleteRequestSchema>

export const DeleteResponseSchema = Schema.Struct({})

export type DeleteResponse = Schema.Schema.Type<typeof DeleteResponseSchema>

export const DescribeIndexStatsRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(VectorFilterSchema),
})

export type DescribeIndexStatsRequest = Schema.Schema.Type<typeof DescribeIndexStatsRequestSchema>

export const VectorDimensionalitySchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(20000),
).annotate({ description: 'The number of dimensions in the vector representation' })

export type VectorDimensionality = Schema.Schema.Type<typeof VectorDimensionalitySchema>

export const IndexNamespaceStatsSchema = Schema.Struct({
  vectorCount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type IndexNamespaceStats = Schema.Schema.Type<typeof IndexNamespaceStatsSchema>

export const DescribeIndexStatsResponseSchema = Schema.Struct({
  dimension: Schema.optionalKey(VectorDimensionalitySchema),
  indexFullness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
    }),
  ),
  namespaces: Schema.optionalKey(Schema.Record(Schema.String, IndexNamespaceStatsSchema)),
  totalVectorCount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type DescribeIndexStatsResponse = Schema.Schema.Type<typeof DescribeIndexStatsResponseSchema>

export const EnvironmentSchema = Schema.Literals([
  'us-west1-gcp',
  'us-east1-gcp',
  'eu-west1-gcp',
  'us-east1-aws',
])

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const ErrorMessageSchema = Schema.String

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const FetchRequestSchema = Schema.Struct({
  ids: Schema.Array(VectorIdSchema),
  namespace: Schema.optionalKey(NamespaceNameSchema),
})

export type FetchRequest = Schema.Schema.Type<typeof FetchRequestSchema>

export const VectorDataSchema = Schema.Array(
  Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
).annotate({
  description:
    'Vector dense data. This should be the same length as the dimension of the index being queried.',
  jsonSchemaExamples: [[1, 2, 3]],
})

export type VectorData = Schema.Schema.Type<typeof VectorDataSchema>

export const FetchResponseSchema = Schema.Struct({
  namespace: Schema.optionalKey(NamespaceNameSchema),
  vectors: Schema.optionalKey(Schema.Record(Schema.String, VectorDataSchema)),
})

export type FetchResponse = Schema.Schema.Type<typeof FetchResponseSchema>

export const IndexMetricSchema = Schema.Literals(['euclidean', 'cosine', 'dotproduct']).annotate({
  description: 'The vector similarity metric of the index',
})

export type IndexMetric = Schema.Schema.Type<typeof IndexMetricSchema>

export const PodTypeSchema = Schema.Literals([
  's1.x1',
  's1.x2',
  's1.x4',
  's1.x8',
  'p1.x1',
  'p1.x2',
  'p1.x4',
  'p1.x8',
  'p2.x1',
  'p2.x2',
  'p2.x4',
  'p2.x8',
]).annotate({ description: 'The pod type' })

export type PodType = Schema.Schema.Type<typeof PodTypeSchema>

export const IndexDatabaseSchema = Schema.Struct({
  dimension: Schema.optionalKey(VectorDimensionalitySchema),
  metric: Schema.optionalKey(IndexMetricSchema),
  name: Schema.optionalKey(IndexNameSchema),
  pod_type: Schema.optionalKey(PodTypeSchema),
  pods: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  shards: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  ),
})

export type IndexDatabase = Schema.Schema.Type<typeof IndexDatabaseSchema>

export const IndexStateSchema = Schema.Literals([
  'Initializing',
  'ScalingUp',
  'ScalingDown',
  'Terminating',
  'Ready',
]).annotate({ description: 'The current status of a index.', jsonSchemaExamples: ['Ready'] })

export type IndexState = Schema.Schema.Type<typeof IndexStateSchema>

export const IndexStatusSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
  ),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ready: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(IndexStateSchema),
})

export type IndexStatus = Schema.Schema.Type<typeof IndexStatusSchema>

export const IndexSchema = Schema.Struct({
  database: Schema.optionalKey(IndexDatabaseSchema),
  status: Schema.optionalKey(IndexStatusSchema),
})

export type Index = Schema.Schema.Type<typeof IndexSchema>

export const IndexConfigurationSchema = Schema.Struct({
  pod_type: Schema.optionalKey(PodTypeSchema),
  replicas: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The desired number of replicas for the index.' }),
})

export type IndexConfiguration = Schema.Schema.Type<typeof IndexConfigurationSchema>

export const IndexMetadataConfigSchema = Schema.Struct({
  indexed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['hello']] }),
  ),
}).annotate({
  description:
    "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
})

export type IndexMetadataConfig = Schema.Schema.Type<typeof IndexMetadataConfigSchema>

export const IndexDefinitionSchema = Schema.Struct({
  dimension: VectorDimensionalitySchema,
  metadata_config: Schema.optionalKey(IndexMetadataConfigSchema),
  metric: Schema.optionalKey(IndexMetricSchema),
  name: IndexNameSchema,
  pod_type: Schema.optionalKey(PodTypeSchema),
  pods: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The number of pods for the index to use,including replicas.' }),
  replicas: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
    }),
  source_collection: Schema.optionalKey(CollectionNameSchema),
})

export type IndexDefinition = Schema.Schema.Type<typeof IndexDefinitionSchema>

export const IndexesListSchema = Schema.Array(IndexNameSchema)

export type IndexesList = Schema.Schema.Type<typeof IndexesListSchema>

export const VectorMetadataSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: [{ hello: 'alpha' }],
})

export type VectorMetadata = Schema.Schema.Type<typeof VectorMetadataSchema>

export const SparseVectorDataSchema = Schema.Struct({
  indices: Schema.Array(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ description: 'The indices of the sparse data.', jsonSchemaExamples: [[1]] }),
  values: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'The corresponding values of the sparse data, which must be the same length as the indices.',
    jsonSchemaExamples: [[2]],
  }),
}).annotate({
  description:
    'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
})

export type SparseVectorData = Schema.Schema.Type<typeof SparseVectorDataSchema>

export const QueryMatchSchema = Schema.Struct({
  id: VectorIdSchema,
  metadata: Schema.optionalKey(VectorMetadataSchema),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  sparseValues: Schema.optionalKey(SparseVectorDataSchema),
  values: Schema.optionalKey(VectorDataSchema),
})

export type QueryMatch = Schema.Schema.Type<typeof QueryMatchSchema>

export const QueryRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(VectorFilterSchema),
  id: Schema.optionalKey(VectorIdSchema),
  includeMetadata: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  includeValues: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  namespace: Schema.optionalKey(NamespaceNameSchema),
  sparseVector: Schema.optionalKey(SparseVectorDataSchema),
  topK: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(10000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
    .annotate({ description: 'The number of results to return for each query.' }),
  vector: Schema.optionalKey(VectorDataSchema),
})

export type QueryRequest = Schema.Schema.Type<typeof QueryRequestSchema>

export const QueryResponseSchema = Schema.Struct({
  matches: Schema.optionalKey(Schema.Array(QueryMatchSchema)),
  namespace: Schema.optionalKey(NamespaceNameSchema),
})

export type QueryResponse = Schema.Schema.Type<typeof QueryResponseSchema>

export const UpdateRequestSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The vector's unique ID" }),
  namespace: Schema.optionalKey(NamespaceNameSchema),
  setMetadata: Schema.optionalKey(VectorMetadataSchema),
  sparseValues: Schema.optionalKey(SparseVectorDataSchema),
  values: Schema.optionalKey(VectorDataSchema),
})

export type UpdateRequest = Schema.Schema.Type<typeof UpdateRequestSchema>

export const UpdateResponseSchema = Schema.Struct({})

export type UpdateResponse = Schema.Schema.Type<typeof UpdateResponseSchema>

export const UpsertVectorSchema = Schema.Struct({
  id: Schema.optionalKey(VectorIdSchema),
  metadata: Schema.optionalKey(VectorMetadataSchema),
  sparseValues: Schema.optionalKey(SparseVectorDataSchema),
  values: Schema.optionalKey(VectorDataSchema),
})

export type UpsertVector = Schema.Schema.Type<typeof UpsertVectorSchema>

export const UpsertRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(NamespaceNameSchema),
  vectors: Schema.Array(UpsertVectorSchema),
})

export type UpsertRequest = Schema.Schema.Type<typeof UpsertRequestSchema>

export const UpsertResponseSchema = Schema.Struct({
  upsertedCount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type UpsertResponse = Schema.Schema.Type<typeof UpsertResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'Api-Key', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'text/plain': { schema: ErrorMessageSchema } },
  description: 'Quota exceeded, or invalid parameters.',
}
export const CollectionNotFoundResponse = {
  content: { 'text/plain': { schema: ErrorMessageSchema } },
  description: 'Collection not found.',
}
export const IndexNotFoundResponse = {
  content: { 'text/plain': { schema: ErrorMessageSchema } },
  description: 'Index not found.',
}
export const InternalErrorResponse = {
  content: { 'text/plain': { schema: ErrorMessageSchema } },
  description: 'Internal error. Can be caused by invalid parameters.',
}

export const getCollectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionsListSchema),
})

export const postCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionDefinitionSchema),
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })),
})

export const postDescribeIndexStatsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DescribeIndexStatsRequestSchema),
  response: Schema.toStandardSchemaV1(DescribeIndexStatsResponseSchema),
})

export const getIndexesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IndexesListSchema),
})

export const postIndexesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IndexDefinitionSchema),
})

export const getIndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema })),
  response: Schema.toStandardSchemaV1(IndexSchema),
})

export const deleteIndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema })),
})

export const patchIndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema })),
  json: Schema.toStandardSchemaV1(IndexConfigurationSchema),
})

export const postQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QueryRequestSchema),
  response: Schema.toStandardSchemaV1(QueryResponseSchema),
})

export const postVectorsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteRequestSchema),
  response: Schema.toStandardSchemaV1(DeleteResponseSchema),
})

export const postVectorsFetchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FetchRequestSchema),
  response: Schema.toStandardSchemaV1(FetchResponseSchema),
})

export const postVectorsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateResponseSchema),
})

export const postVectorsUpsertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpsertRequestSchema),
  response: Schema.toStandardSchemaV1(UpsertResponseSchema),
})
