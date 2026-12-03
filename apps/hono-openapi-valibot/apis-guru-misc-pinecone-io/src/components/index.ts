import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CollectionNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique name of a collection.'),
    v.metadata({ examples: ['example'] }),
  ),
  v.metadata({ ref: 'CollectionName' }),
)

export type CollectionName = v.InferOutput<typeof CollectionNameSchema>

export const CollectionStateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The current status of a collection.'),
    v.metadata({ examples: ['Ready'] }),
  ),
  v.metadata({ ref: 'CollectionState' }),
)

export type CollectionState = v.InferOutput<typeof CollectionStateSchema>

export const CollectionSchema = v.pipe(
  v.object({
    name: CollectionNameSchema,
    size: v.pipe(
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
      v.metadata({ examples: [3590359] }),
    ),
    status: CollectionStateSchema,
  }),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const IndexNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
    v.description('The unique name of an index.'),
    v.metadata({ examples: ['example'] }),
  ),
  v.metadata({ ref: 'IndexName' }),
)

export type IndexName = v.InferOutput<typeof IndexNameSchema>

export const CollectionDefinitionSchema = v.pipe(
  v.object({ name: CollectionNameSchema, source: IndexNameSchema }),
  v.metadata({ ref: 'CollectionDefinition' }),
)

export type CollectionDefinition = v.InferOutput<typeof CollectionDefinitionSchema>

export const CollectionsListSchema = v.pipe(
  v.array(CollectionNameSchema),
  v.metadata({ ref: 'CollectionsList' }),
)

export type CollectionsList = v.InferOutput<typeof CollectionsListSchema>

export const VectorFilterSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
    ),
    v.metadata({ examples: [{ hello: ['alpha', 'bravo'] }] }),
  ),
  v.metadata({ ref: 'VectorFilter' }),
)

export type VectorFilter = v.InferOutput<typeof VectorFilterSchema>

export const VectorIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique ID of a vector'),
    v.metadata({ examples: ['vector-0'] }),
  ),
  v.metadata({ ref: 'VectorId' }),
)

export type VectorId = v.InferOutput<typeof VectorIdSchema>

export const NamespaceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('An index namespace name'),
    v.metadata({ examples: ['namespace-0'] }),
  ),
  v.metadata({ ref: 'NamespaceName' }),
)

export type NamespaceName = v.InferOutput<typeof NamespaceNameSchema>

export const DeleteRequestSchema = v.pipe(
  v.object({
    deleteAll: v.optional(v.boolean(), false),
    filter: v.optional(VectorFilterSchema),
    ids: v.optional(v.array(VectorIdSchema)),
    namespace: v.optional(NamespaceNameSchema),
  }),
  v.metadata({ ref: 'DeleteRequest' }),
)

export type DeleteRequest = v.InferOutput<typeof DeleteRequestSchema>

export const DeleteResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResponse' }),
)

export type DeleteResponse = v.InferOutput<typeof DeleteResponseSchema>

export const DescribeIndexStatsRequestSchema = v.pipe(
  v.partial(v.object({ filter: VectorFilterSchema })),
  v.metadata({ ref: 'DescribeIndexStatsRequest' }),
)

export type DescribeIndexStatsRequest = v.InferOutput<typeof DescribeIndexStatsRequestSchema>

export const VectorDimensionalitySchema = v.pipe(
  v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(20000),
    ),
    v.description('The number of dimensions in the vector representation'),
  ),
  v.metadata({ ref: 'VectorDimensionality' }),
)

export type VectorDimensionality = v.InferOutput<typeof VectorDimensionalitySchema>

export const IndexNamespaceStatsSchema = v.pipe(
  v.partial(
    v.object({
      vectorCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'IndexNamespaceStats' }),
)

export type IndexNamespaceStats = v.InferOutput<typeof IndexNamespaceStatsSchema>

export const DescribeIndexStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dimension: VectorDimensionalitySchema,
      indexFullness: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
        ),
      ),
      namespaces: v.record(v.string(), IndexNamespaceStatsSchema),
      totalVectorCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'DescribeIndexStatsResponse' }),
)

export type DescribeIndexStatsResponse = v.InferOutput<typeof DescribeIndexStatsResponseSchema>

export const EnvironmentSchema = v.pipe(
  v.picklist(['us-west1-gcp', 'us-east1-gcp', 'eu-west1-gcp', 'us-east1-aws']),
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const FetchRequestSchema = v.pipe(
  v.object({ ids: v.array(VectorIdSchema), namespace: v.optional(NamespaceNameSchema) }),
  v.metadata({ ref: 'FetchRequest' }),
)

export type FetchRequest = v.InferOutput<typeof FetchRequestSchema>

export const VectorDataSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    v.description(
      'Vector dense data. This should be the same length as the dimension of the index being queried.',
    ),
    v.metadata({ examples: [[1, 2, 3]] }),
  ),
  v.metadata({ ref: 'VectorData' }),
)

export type VectorData = v.InferOutput<typeof VectorDataSchema>

export const FetchResponseSchema = v.pipe(
  v.partial(
    v.object({ namespace: NamespaceNameSchema, vectors: v.record(v.string(), VectorDataSchema) }),
  ),
  v.metadata({ ref: 'FetchResponse' }),
)

export type FetchResponse = v.InferOutput<typeof FetchResponseSchema>

export const IndexMetricSchema = v.pipe(
  v.pipe(
    v.picklist(['euclidean', 'cosine', 'dotproduct']),
    v.description('The vector similarity metric of the index'),
  ),
  v.metadata({ ref: 'IndexMetric' }),
)

export type IndexMetric = v.InferOutput<typeof IndexMetricSchema>

export const PodTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The pod type'),
  ),
  v.metadata({ ref: 'PodType' }),
)

export type PodType = v.InferOutput<typeof PodTypeSchema>

export const IndexDatabaseSchema = v.pipe(
  v.partial(
    v.object({
      dimension: VectorDimensionalitySchema,
      metric: IndexMetricSchema,
      name: IndexNameSchema,
      pod_type: PodTypeSchema,
      pods: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      replicas: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      shards: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  ),
  v.metadata({ ref: 'IndexDatabase' }),
)

export type IndexDatabase = v.InferOutput<typeof IndexDatabaseSchema>

export const IndexStateSchema = v.pipe(
  v.pipe(
    v.picklist(['Initializing', 'ScalingUp', 'ScalingDown', 'Terminating', 'Ready']),
    v.description('The current status of a index.'),
    v.metadata({ examples: ['Ready'] }),
  ),
  v.metadata({ ref: 'IndexState' }),
)

export type IndexState = v.InferOutput<typeof IndexStateSchema>

export const IndexStatusSchema = v.pipe(
  v.partial(
    v.object({
      host: v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ready: v.boolean(),
      state: IndexStateSchema,
    }),
  ),
  v.metadata({ ref: 'IndexStatus' }),
)

export type IndexStatus = v.InferOutput<typeof IndexStatusSchema>

export const IndexSchema = v.pipe(
  v.partial(v.object({ database: IndexDatabaseSchema, status: IndexStatusSchema })),
  v.metadata({ ref: 'Index' }),
)

export type Index = v.InferOutput<typeof IndexSchema>

export const IndexConfigurationSchema = v.pipe(
  v.object({
    pod_type: v.optional(PodTypeSchema),
    replicas: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      v.description('The desired number of replicas for the index.'),
    ),
  }),
  v.metadata({ ref: 'IndexConfiguration' }),
)

export type IndexConfiguration = v.InferOutput<typeof IndexConfigurationSchema>

export const IndexMetadataConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ indexed: v.pipe(v.array(v.string()), v.metadata({ examples: [['hello']] })) }),
    ),
    v.description(
      "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
    ),
  ),
  v.metadata({ ref: 'IndexMetadataConfig' }),
)

export type IndexMetadataConfig = v.InferOutput<typeof IndexMetadataConfigSchema>

export const IndexDefinitionSchema = v.pipe(
  v.object({
    dimension: VectorDimensionalitySchema,
    metadata_config: v.optional(IndexMetadataConfigSchema),
    metric: v.optional(IndexMetricSchema),
    name: IndexNameSchema,
    pod_type: v.optional(PodTypeSchema),
    pods: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      v.description('The number of pods for the index to use,including replicas.'),
    ),
    replicas: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      v.description(
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
      ),
    ),
    source_collection: v.optional(CollectionNameSchema),
  }),
  v.metadata({ ref: 'IndexDefinition' }),
)

export type IndexDefinition = v.InferOutput<typeof IndexDefinitionSchema>

export const IndexesListSchema = v.pipe(
  v.array(IndexNameSchema),
  v.metadata({ ref: 'IndexesList' }),
)

export type IndexesList = v.InferOutput<typeof IndexesListSchema>

export const VectorMetadataSchema = v.pipe(
  v.pipe(v.any(), v.metadata({ examples: [{ hello: 'alpha' }] })),
  v.metadata({ ref: 'VectorMetadata' }),
)

export type VectorMetadata = v.InferOutput<typeof VectorMetadataSchema>

export const SparseVectorDataSchema = v.pipe(
  v.pipe(
    v.object({
      indices: v.pipe(
        v.array(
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
        ),
        v.description('The indices of the sparse data.'),
        v.metadata({ examples: [[1]] }),
      ),
      values: v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'The corresponding values of the sparse data, which must be the same length as the indices.',
        ),
        v.metadata({ examples: [[2]] }),
      ),
    }),
    v.description(
      'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
    ),
  ),
  v.metadata({ ref: 'SparseVectorData' }),
)

export type SparseVectorData = v.InferOutput<typeof SparseVectorDataSchema>

export const QueryMatchSchema = v.pipe(
  v.object({
    id: VectorIdSchema,
    metadata: v.optional(VectorMetadataSchema),
    score: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    sparseValues: v.optional(SparseVectorDataSchema),
    values: v.optional(VectorDataSchema),
  }),
  v.metadata({ ref: 'QueryMatch' }),
)

export type QueryMatch = v.InferOutput<typeof QueryMatchSchema>

export const QueryRequestSchema = v.pipe(
  v.object({
    filter: v.optional(VectorFilterSchema),
    id: v.optional(VectorIdSchema),
    includeMetadata: v.optional(v.boolean(), false),
    includeValues: v.optional(v.boolean(), false),
    namespace: v.optional(NamespaceNameSchema),
    sparseVector: v.optional(SparseVectorDataSchema),
    topK: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(10000n),
        ),
        100n,
      ),
      v.description('The number of results to return for each query.'),
    ),
    vector: v.optional(VectorDataSchema),
  }),
  v.metadata({ ref: 'QueryRequest' }),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const QueryResponseSchema = v.pipe(
  v.partial(v.object({ matches: v.array(QueryMatchSchema), namespace: NamespaceNameSchema })),
  v.metadata({ ref: 'QueryResponse' }),
)

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const UpdateRequestSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description("The vector's unique ID")),
    namespace: v.optional(NamespaceNameSchema),
    setMetadata: v.optional(VectorMetadataSchema),
    sparseValues: v.optional(SparseVectorDataSchema),
    values: v.optional(VectorDataSchema),
  }),
  v.metadata({ ref: 'UpdateRequest' }),
)

export type UpdateRequest = v.InferOutput<typeof UpdateRequestSchema>

export const UpdateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResponse' }),
)

export type UpdateResponse = v.InferOutput<typeof UpdateResponseSchema>

export const UpsertVectorSchema = v.pipe(
  v.partial(
    v.object({
      id: VectorIdSchema,
      metadata: VectorMetadataSchema,
      sparseValues: SparseVectorDataSchema,
      values: VectorDataSchema,
    }),
  ),
  v.metadata({ ref: 'UpsertVector' }),
)

export type UpsertVector = v.InferOutput<typeof UpsertVectorSchema>

export const UpsertRequestSchema = v.pipe(
  v.object({ namespace: v.optional(NamespaceNameSchema), vectors: v.array(UpsertVectorSchema) }),
  v.metadata({ ref: 'UpsertRequest' }),
)

export type UpsertRequest = v.InferOutput<typeof UpsertRequestSchema>

export const UpsertResponseSchema = v.pipe(
  v.partial(
    v.object({
      upsertedCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'UpsertResponse' }),
)

export type UpsertResponse = v.InferOutput<typeof UpsertResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'Api-Key', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'text/plain': { schema: resolver(ErrorMessageSchema) } },
  description: 'Quota exceeded, or invalid parameters.',
}
export const CollectionNotFoundResponse = {
  content: { 'text/plain': { schema: resolver(ErrorMessageSchema) } },
  description: 'Collection not found.',
}
export const IndexNotFoundResponse = {
  content: { 'text/plain': { schema: resolver(ErrorMessageSchema) } },
  description: 'Index not found.',
}
export const InternalErrorResponse = {
  content: { 'text/plain': { schema: resolver(ErrorMessageSchema) } },
  description: 'Internal error. Can be caused by invalid parameters.',
}
