import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CollectionNameSchema = z
  .string()
  .meta({ description: 'The unique name of a collection.', examples: ['example'] })

export type CollectionName = z.infer<typeof CollectionNameSchema>

export const CollectionStateSchema = z
  .string()
  .meta({ description: 'The current status of a collection.', examples: ['Ready'] })

export type CollectionState = z.infer<typeof CollectionStateSchema>

export const CollectionSchema = z.object({
  name: CollectionNameSchema,
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [3590359] }),
  status: CollectionStateSchema,
})

export type Collection = z.infer<typeof CollectionSchema>

export const IndexNameSchema = z
  .string()
  .min(1)
  .max(45)
  .meta({ description: 'The unique name of an index.', examples: ['example'] })

export type IndexName = z.infer<typeof IndexNameSchema>

export const CollectionDefinitionSchema = z.object({
  name: CollectionNameSchema,
  source: IndexNameSchema,
})

export type CollectionDefinition = z.infer<typeof CollectionDefinitionSchema>

export const CollectionsListSchema = z.array(CollectionNameSchema)

export type CollectionsList = z.infer<typeof CollectionsListSchema>

export const VectorFilterSchema = z
  .any()
  .meta({
    description:
      'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
    examples: [{ hello: ['alpha', 'bravo'] }],
  })

export type VectorFilter = z.infer<typeof VectorFilterSchema>

export const VectorIdSchema = z
  .string()
  .meta({ description: 'The unique ID of a vector', examples: ['vector-0'] })

export type VectorId = z.infer<typeof VectorIdSchema>

export const NamespaceNameSchema = z
  .string()
  .meta({ description: 'An index namespace name', examples: ['namespace-0'] })

export type NamespaceName = z.infer<typeof NamespaceNameSchema>

export const DeleteRequestSchema = z.object({
  deleteAll: z.boolean().default(false).exactOptional(),
  filter: VectorFilterSchema.exactOptional(),
  ids: z.array(VectorIdSchema).exactOptional(),
  namespace: NamespaceNameSchema.exactOptional(),
})

export type DeleteRequest = z.infer<typeof DeleteRequestSchema>

export const DeleteResponseSchema = z.object({})

export type DeleteResponse = z.infer<typeof DeleteResponseSchema>

export const DescribeIndexStatsRequestSchema = z.object({
  filter: VectorFilterSchema.exactOptional(),
})

export type DescribeIndexStatsRequest = z.infer<typeof DescribeIndexStatsRequestSchema>

export const VectorDimensionalitySchema = z
  .int32()
  .min(1)
  .max(20000)
  .meta({ description: 'The number of dimensions in the vector representation' })

export type VectorDimensionality = z.infer<typeof VectorDimensionalitySchema>

export const IndexNamespaceStatsSchema = z.object({
  vectorCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type IndexNamespaceStats = z.infer<typeof IndexNamespaceStatsSchema>

export const DescribeIndexStatsResponseSchema = z.object({
  dimension: VectorDimensionalitySchema.exactOptional(),
  indexFullness: z
    .float32()
    .meta({
      description:
        'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
    })
    .exactOptional(),
  namespaces: z.record(z.string(), IndexNamespaceStatsSchema).exactOptional(),
  totalVectorCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type DescribeIndexStatsResponse = z.infer<typeof DescribeIndexStatsResponseSchema>

export const EnvironmentSchema = z.enum([
  'us-west1-gcp',
  'us-east1-gcp',
  'eu-west1-gcp',
  'us-east1-aws',
])

export type Environment = z.infer<typeof EnvironmentSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const FetchRequestSchema = z.object({
  ids: z.array(VectorIdSchema),
  namespace: NamespaceNameSchema.exactOptional(),
})

export type FetchRequest = z.infer<typeof FetchRequestSchema>

export const VectorDataSchema = z
  .array(z.float32())
  .meta({
    description:
      'Vector dense data. This should be the same length as the dimension of the index being queried.',
    examples: [[1, 2, 3]],
  })

export type VectorData = z.infer<typeof VectorDataSchema>

export const FetchResponseSchema = z.object({
  namespace: NamespaceNameSchema.exactOptional(),
  vectors: z.record(z.string(), VectorDataSchema).exactOptional(),
})

export type FetchResponse = z.infer<typeof FetchResponseSchema>

export const IndexMetricSchema = z
  .enum(['euclidean', 'cosine', 'dotproduct'])
  .meta({ description: 'The vector similarity metric of the index' })

export type IndexMetric = z.infer<typeof IndexMetricSchema>

export const PodTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The pod type' })

export type PodType = z.infer<typeof PodTypeSchema>

export const IndexDatabaseSchema = z.object({
  dimension: VectorDimensionalitySchema.exactOptional(),
  metric: IndexMetricSchema.exactOptional(),
  name: IndexNameSchema.exactOptional(),
  pod_type: PodTypeSchema.exactOptional(),
  pods: z.int32().min(1).exactOptional(),
  replicas: z.int32().min(1).exactOptional(),
  shards: z.int32().min(1).exactOptional(),
})

export type IndexDatabase = z.infer<typeof IndexDatabaseSchema>

export const IndexStateSchema = z
  .enum(['Initializing', 'ScalingUp', 'ScalingDown', 'Terminating', 'Ready'])
  .meta({ description: 'The current status of a index.', examples: ['Ready'] })

export type IndexState = z.infer<typeof IndexStateSchema>

export const IndexStatusSchema = z.object({
  host: z.hostname().exactOptional(),
  port: z.int32().exactOptional(),
  ready: z.boolean().exactOptional(),
  state: IndexStateSchema.exactOptional(),
})

export type IndexStatus = z.infer<typeof IndexStatusSchema>

export const IndexSchema = z.object({
  database: IndexDatabaseSchema.exactOptional(),
  status: IndexStatusSchema.exactOptional(),
})

export type Index = z.infer<typeof IndexSchema>

export const IndexConfigurationSchema = z.object({
  pod_type: PodTypeSchema.exactOptional(),
  replicas: z
    .int32()
    .min(1)
    .default(1)
    .meta({ description: 'The desired number of replicas for the index.' })
    .exactOptional(),
})

export type IndexConfiguration = z.infer<typeof IndexConfigurationSchema>

export const IndexMetadataConfigSchema = z
  .object({
    indexed: z
      .array(z.string())
      .meta({ examples: [['hello']] })
      .exactOptional(),
  })
  .meta({
    description:
      "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
  })

export type IndexMetadataConfig = z.infer<typeof IndexMetadataConfigSchema>

export const IndexDefinitionSchema = z.object({
  dimension: VectorDimensionalitySchema,
  metadata_config: IndexMetadataConfigSchema.exactOptional(),
  metric: IndexMetricSchema.exactOptional(),
  name: IndexNameSchema,
  pod_type: PodTypeSchema.exactOptional(),
  pods: z
    .int32()
    .min(1)
    .default(1)
    .meta({ description: 'The number of pods for the index to use,including replicas.' })
    .exactOptional(),
  replicas: z
    .int32()
    .min(1)
    .default(1)
    .meta({
      description:
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
    })
    .exactOptional(),
  source_collection: CollectionNameSchema.exactOptional(),
})

export type IndexDefinition = z.infer<typeof IndexDefinitionSchema>

export const IndexesListSchema = z.array(IndexNameSchema)

export type IndexesList = z.infer<typeof IndexesListSchema>

export const VectorMetadataSchema = z.any().meta({ examples: [{ hello: 'alpha' }] })

export type VectorMetadata = z.infer<typeof VectorMetadataSchema>

export const SparseVectorDataSchema = z
  .object({
    indices: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'The indices of the sparse data.', examples: [[1]] }),
    values: z
      .array(z.float32())
      .meta({
        description:
          'The corresponding values of the sparse data, which must be the same length as the indices.',
        examples: [[2]],
      }),
  })
  .meta({
    description:
      'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
  })

export type SparseVectorData = z.infer<typeof SparseVectorDataSchema>

export const QueryMatchSchema = z.object({
  id: VectorIdSchema,
  metadata: VectorMetadataSchema.exactOptional(),
  score: z.float32().exactOptional(),
  sparseValues: SparseVectorDataSchema.exactOptional(),
  values: VectorDataSchema.exactOptional(),
})

export type QueryMatch = z.infer<typeof QueryMatchSchema>

export const QueryRequestSchema = z.object({
  filter: VectorFilterSchema.exactOptional(),
  id: VectorIdSchema.exactOptional(),
  includeMetadata: z.boolean().default(false).exactOptional(),
  includeValues: z.boolean().default(false).exactOptional(),
  namespace: NamespaceNameSchema.exactOptional(),
  sparseVector: SparseVectorDataSchema.exactOptional(),
  topK: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(10000n))
    .default(100n)
    .meta({ description: 'The number of results to return for each query.' }),
  vector: VectorDataSchema.exactOptional(),
})

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryResponseSchema = z.object({
  matches: z.array(QueryMatchSchema).exactOptional(),
  namespace: NamespaceNameSchema.exactOptional(),
})

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const UpdateRequestSchema = z.object({
  id: z.string().meta({ description: "The vector's unique ID" }),
  namespace: NamespaceNameSchema.exactOptional(),
  setMetadata: VectorMetadataSchema.exactOptional(),
  sparseValues: SparseVectorDataSchema.exactOptional(),
  values: VectorDataSchema.exactOptional(),
})

export type UpdateRequest = z.infer<typeof UpdateRequestSchema>

export const UpdateResponseSchema = z.object({})

export type UpdateResponse = z.infer<typeof UpdateResponseSchema>

export const UpsertVectorSchema = z.object({
  id: VectorIdSchema.exactOptional(),
  metadata: VectorMetadataSchema.exactOptional(),
  sparseValues: SparseVectorDataSchema.exactOptional(),
  values: VectorDataSchema.exactOptional(),
})

export type UpsertVector = z.infer<typeof UpsertVectorSchema>

export const UpsertRequestSchema = z.object({
  namespace: NamespaceNameSchema.exactOptional(),
  vectors: z.array(UpsertVectorSchema),
})

export type UpsertRequest = z.infer<typeof UpsertRequestSchema>

export const UpsertResponseSchema = z.object({
  upsertedCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type UpsertResponse = z.infer<typeof UpsertResponseSchema>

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

export const getCollectionsHandler = defineHandler({ response: CollectionsListSchema })

export const postCollectionsHandler = defineHandler({ json: CollectionDefinitionSchema })

export const getCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collectionName: CollectionNameSchema }),
  response: CollectionSchema,
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collectionName: CollectionNameSchema }),
})

export const postDescribeIndexStatsHandler = defineHandler({
  json: DescribeIndexStatsRequestSchema,
  response: DescribeIndexStatsResponseSchema,
})

export const getIndexesHandler = defineHandler({ response: IndexesListSchema })

export const postIndexesHandler = defineHandler({ json: IndexDefinitionSchema })

export const getIndexesIndexNameHandler = defineHandler({
  param: z.object({ indexName: IndexNameSchema }),
  response: IndexSchema,
})

export const deleteIndexesIndexNameHandler = defineHandler({
  param: z.object({ indexName: IndexNameSchema }),
})

export const patchIndexesIndexNameHandler = defineHandler({
  param: z.object({ indexName: IndexNameSchema }),
  json: IndexConfigurationSchema,
})

export const postQueryHandler = defineHandler({
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})

export const postVectorsDeleteHandler = defineHandler({
  json: DeleteRequestSchema,
  response: DeleteResponseSchema,
})

export const postVectorsFetchHandler = defineHandler({
  json: FetchRequestSchema,
  response: FetchResponseSchema,
})

export const postVectorsUpdateHandler = defineHandler({
  json: UpdateRequestSchema,
  response: UpdateResponseSchema,
})

export const postVectorsUpsertHandler = defineHandler({
  json: UpsertRequestSchema,
  response: UpsertResponseSchema,
})
