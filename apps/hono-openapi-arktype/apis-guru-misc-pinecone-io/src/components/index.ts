import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CollectionNameSchema = type('string')
  .describe('The unique name of a collection.')
  .configure({ ref: 'CollectionName' })

export type CollectionName = typeof CollectionNameSchema.infer

export const CollectionStateSchema = type('string')
  .describe('The current status of a collection.')
  .configure({ ref: 'CollectionState' })

export type CollectionState = typeof CollectionStateSchema.infer

export const CollectionSchema = type({
  name: CollectionNameSchema,
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: CollectionStateSchema,
}).configure({ ref: 'Collection' })

export type Collection = typeof CollectionSchema.infer

export const IndexNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
  .describe('The unique name of an index.')
  .configure({ ref: 'IndexName' })

export type IndexName = typeof IndexNameSchema.infer

export const CollectionDefinitionSchema = type({
  name: CollectionNameSchema,
  source: IndexNameSchema,
}).configure({ ref: 'CollectionDefinition' })

export type CollectionDefinition = typeof CollectionDefinitionSchema.infer

export const CollectionsListSchema = type(CollectionNameSchema)
  .array()
  .configure({ ref: 'CollectionsList' })

export type CollectionsList = typeof CollectionsListSchema.infer

export const VectorFilterSchema = type('unknown')
  .describe(
    'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
  )
  .configure({ ref: 'VectorFilter' })

export type VectorFilter = typeof VectorFilterSchema.infer

export const VectorIdSchema = type('string')
  .describe('The unique ID of a vector')
  .configure({ ref: 'VectorId' })

export type VectorId = typeof VectorIdSchema.infer

export const NamespaceNameSchema = type('string')
  .describe('An index namespace name')
  .configure({ ref: 'NamespaceName' })

export type NamespaceName = typeof NamespaceNameSchema.infer

export const DeleteRequestSchema = type({
  'deleteAll?': 'boolean',
  'filter?': VectorFilterSchema,
  'ids?': type(VectorIdSchema).array(),
  'namespace?': NamespaceNameSchema,
}).configure({ ref: 'DeleteRequest' })

export type DeleteRequest = typeof DeleteRequestSchema.infer

export const DeleteResponseSchema = type({}).configure({ ref: 'DeleteResponse' })

export type DeleteResponse = typeof DeleteResponseSchema.infer

export const DescribeIndexStatsRequestSchema = type({ 'filter?': VectorFilterSchema }).configure({
  ref: 'DescribeIndexStatsRequest',
})

export type DescribeIndexStatsRequest = typeof DescribeIndexStatsRequestSchema.infer

export const VectorDimensionalitySchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20000',
)
  .describe('The number of dimensions in the vector representation')
  .configure({ ref: 'VectorDimensionality' })

export type VectorDimensionality = typeof VectorDimensionalitySchema.infer

export const IndexNamespaceStatsSchema = type({
  'vectorCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'IndexNamespaceStats' })

export type IndexNamespaceStats = typeof IndexNamespaceStatsSchema.infer

export const DescribeIndexStatsResponseSchema = type({
  'dimension?': VectorDimensionalitySchema,
  'indexFullness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
    ),
  'namespaces?': type({ '[string]': IndexNamespaceStatsSchema }),
  'totalVectorCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'DescribeIndexStatsResponse' })

export type DescribeIndexStatsResponse = typeof DescribeIndexStatsResponseSchema.infer

export const EnvironmentSchema = type(
  "'us-west1-gcp' | 'us-east1-gcp' | 'eu-west1-gcp' | 'us-east1-aws'",
).configure({ ref: 'Environment' })

export type Environment = typeof EnvironmentSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const FetchRequestSchema = type({
  ids: type(VectorIdSchema).array(),
  'namespace?': NamespaceNameSchema,
}).configure({ ref: 'FetchRequest' })

export type FetchRequest = typeof FetchRequestSchema.infer

export const VectorDataSchema = type(
  type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
)
  .array()
  .describe(
    'Vector dense data. This should be the same length as the dimension of the index being queried.',
  )
  .configure({ ref: 'VectorData' })

export type VectorData = typeof VectorDataSchema.infer

export const FetchResponseSchema = type({
  'namespace?': NamespaceNameSchema,
  'vectors?': type({ '[string]': VectorDataSchema }),
}).configure({ ref: 'FetchResponse' })

export type FetchResponse = typeof FetchResponseSchema.infer

export const IndexMetricSchema = type("'euclidean' | 'cosine' | 'dotproduct'")
  .describe('The vector similarity metric of the index')
  .configure({ ref: 'IndexMetric' })

export type IndexMetric = typeof IndexMetricSchema.infer

export const PodTypeSchema = type(
  "'s1.x1' | 's1.x2' | 's1.x4' | 's1.x8' | 'p1.x1' | 'p1.x2' | 'p1.x4' | 'p1.x8' | 'p2.x1' | 'p2.x2' | 'p2.x4' | 'p2.x8'",
)
  .describe('The pod type')
  .configure({ ref: 'PodType' })

export type PodType = typeof PodTypeSchema.infer

export const IndexDatabaseSchema = type({
  'dimension?': VectorDimensionalitySchema,
  'metric?': IndexMetricSchema,
  'name?': IndexNameSchema,
  'pod_type?': PodTypeSchema,
  'pods?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'replicas?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'shards?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
}).configure({ ref: 'IndexDatabase' })

export type IndexDatabase = typeof IndexDatabaseSchema.infer

export const IndexStateSchema = type(
  "'Initializing' | 'ScalingUp' | 'ScalingDown' | 'Terminating' | 'Ready'",
)
  .describe('The current status of a index.')
  .configure({ ref: 'IndexState' })

export type IndexState = typeof IndexStateSchema.infer

export const IndexStatusSchema = type({
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ready?': 'boolean',
  'state?': IndexStateSchema,
}).configure({ ref: 'IndexStatus' })

export type IndexStatus = typeof IndexStatusSchema.infer

export const IndexSchema = type({
  'database?': IndexDatabaseSchema,
  'status?': IndexStatusSchema,
}).configure({ ref: 'Index' })

export type Index = typeof IndexSchema.infer

export const IndexConfigurationSchema = type({
  'pod_type?': PodTypeSchema,
  'replicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The desired number of replicas for the index.'),
}).configure({ ref: 'IndexConfiguration' })

export type IndexConfiguration = typeof IndexConfigurationSchema.infer

export const IndexMetadataConfigSchema = type({ 'indexed?': 'string[]' })
  .describe(
    "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
  )
  .configure({ ref: 'IndexMetadataConfig' })

export type IndexMetadataConfig = typeof IndexMetadataConfigSchema.infer

export const IndexDefinitionSchema = type({
  dimension: VectorDimensionalitySchema,
  'metadata_config?': IndexMetadataConfigSchema,
  'metric?': IndexMetricSchema,
  name: IndexNameSchema,
  'pod_type?': PodTypeSchema,
  'pods?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The number of pods for the index to use,including replicas.'),
  'replicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
  ),
  'source_collection?': CollectionNameSchema,
}).configure({ ref: 'IndexDefinition' })

export type IndexDefinition = typeof IndexDefinitionSchema.infer

export const IndexesListSchema = type(IndexNameSchema).array().configure({ ref: 'IndexesList' })

export type IndexesList = typeof IndexesListSchema.infer

export const VectorMetadataSchema = type('unknown').configure({ ref: 'VectorMetadata' })

export type VectorMetadata = typeof VectorMetadataSchema.infer

export const SparseVectorDataSchema = type({
  indices: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The indices of the sparse data.'),
  values: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'The corresponding values of the sparse data, which must be the same length as the indices.',
    ),
})
  .describe(
    'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
  )
  .configure({ ref: 'SparseVectorData' })

export type SparseVectorData = typeof SparseVectorDataSchema.infer

export const QueryMatchSchema = type({
  id: VectorIdSchema,
  'metadata?': VectorMetadataSchema,
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sparseValues?': SparseVectorDataSchema,
  'values?': VectorDataSchema,
}).configure({ ref: 'QueryMatch' })

export type QueryMatch = typeof QueryMatchSchema.infer

export const QueryRequestSchema = type({
  'filter?': VectorFilterSchema,
  'id?': VectorIdSchema,
  'includeMetadata?': 'boolean',
  'includeValues?': 'boolean',
  'namespace?': NamespaceNameSchema,
  'sparseVector?': SparseVectorDataSchema,
  topK: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
    .describe('The number of results to return for each query.'),
  'vector?': VectorDataSchema,
}).configure({ ref: 'QueryRequest' })

export type QueryRequest = typeof QueryRequestSchema.infer

export const QueryResponseSchema = type({
  'matches?': type(QueryMatchSchema).array(),
  'namespace?': NamespaceNameSchema,
}).configure({ ref: 'QueryResponse' })

export type QueryResponse = typeof QueryResponseSchema.infer

export const UpdateRequestSchema = type({
  id: type('string').describe("The vector's unique ID"),
  'namespace?': NamespaceNameSchema,
  'setMetadata?': VectorMetadataSchema,
  'sparseValues?': SparseVectorDataSchema,
  'values?': VectorDataSchema,
}).configure({ ref: 'UpdateRequest' })

export type UpdateRequest = typeof UpdateRequestSchema.infer

export const UpdateResponseSchema = type({}).configure({ ref: 'UpdateResponse' })

export type UpdateResponse = typeof UpdateResponseSchema.infer

export const UpsertVectorSchema = type({
  'id?': VectorIdSchema,
  'metadata?': VectorMetadataSchema,
  'sparseValues?': SparseVectorDataSchema,
  'values?': VectorDataSchema,
}).configure({ ref: 'UpsertVector' })

export type UpsertVector = typeof UpsertVectorSchema.infer

export const UpsertRequestSchema = type({
  'namespace?': NamespaceNameSchema,
  vectors: type(UpsertVectorSchema).array(),
}).configure({ ref: 'UpsertRequest' })

export type UpsertRequest = typeof UpsertRequestSchema.infer

export const UpsertResponseSchema = type({
  'upsertedCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'UpsertResponse' })

export type UpsertResponse = typeof UpsertResponseSchema.infer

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
