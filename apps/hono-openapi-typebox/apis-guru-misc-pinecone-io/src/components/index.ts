import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CollectionNameSchema = Type.String({
  ref: 'CollectionName',
  description: 'The unique name of a collection.',
  examples: ['example'],
})

export type CollectionName = Static<typeof CollectionNameSchema>

export const CollectionStateSchema = Type.String({
  ref: 'CollectionState',
  description: 'The current status of a collection.',
  examples: ['Ready'],
})

export type CollectionState = Static<typeof CollectionStateSchema>

export const CollectionSchema = Type.Object(
  {
    name: CollectionNameSchema,
    size: Type.Integer({ examples: [3590359] }),
    status: CollectionStateSchema,
  },
  { ref: 'Collection' },
)

export type Collection = Static<typeof CollectionSchema>

export const IndexNameSchema = Type.String({
  ref: 'IndexName',
  minLength: 1,
  maxLength: 45,
  description: 'The unique name of an index.',
  examples: ['example'],
})

export type IndexName = Static<typeof IndexNameSchema>

export const CollectionDefinitionSchema = Type.Object(
  { name: CollectionNameSchema, source: IndexNameSchema },
  { ref: 'CollectionDefinition' },
)

export type CollectionDefinition = Static<typeof CollectionDefinitionSchema>

export const CollectionsListSchema = Type.Array(CollectionNameSchema, { ref: 'CollectionsList' })

export type CollectionsList = Static<typeof CollectionsListSchema>

export const VectorFilterSchema = Type.Any({
  ref: 'VectorFilter',
  description:
    'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
  examples: [{ hello: ['alpha', 'bravo'] }],
})

export type VectorFilter = Static<typeof VectorFilterSchema>

export const VectorIdSchema = Type.String({
  ref: 'VectorId',
  description: 'The unique ID of a vector',
  examples: ['vector-0'],
})

export type VectorId = Static<typeof VectorIdSchema>

export const NamespaceNameSchema = Type.String({
  ref: 'NamespaceName',
  description: 'An index namespace name',
  examples: ['namespace-0'],
})

export type NamespaceName = Static<typeof NamespaceNameSchema>

export const DeleteRequestSchema = Type.Object(
  {
    deleteAll: Type.Optional(Type.Boolean({ default: false })),
    filter: Type.Optional(VectorFilterSchema),
    ids: Type.Optional(Type.Array(VectorIdSchema)),
    namespace: Type.Optional(NamespaceNameSchema),
  },
  { ref: 'DeleteRequest' },
)

export type DeleteRequest = Static<typeof DeleteRequestSchema>

export const DeleteResponseSchema = Type.Object({}, { ref: 'DeleteResponse' })

export type DeleteResponse = Static<typeof DeleteResponseSchema>

export const DescribeIndexStatsRequestSchema = Type.Object(
  { filter: Type.Optional(VectorFilterSchema) },
  { ref: 'DescribeIndexStatsRequest' },
)

export type DescribeIndexStatsRequest = Static<typeof DescribeIndexStatsRequestSchema>

export const VectorDimensionalitySchema = Type.Integer({
  ref: 'VectorDimensionality',
  minimum: 1,
  maximum: 20000,
  description: 'The number of dimensions in the vector representation',
})

export type VectorDimensionality = Static<typeof VectorDimensionalitySchema>

export const IndexNamespaceStatsSchema = Type.Object(
  { vectorCount: Type.Optional(Type.Integer()) },
  { ref: 'IndexNamespaceStats' },
)

export type IndexNamespaceStats = Static<typeof IndexNamespaceStatsSchema>

export const DescribeIndexStatsResponseSchema = Type.Object(
  {
    dimension: Type.Optional(VectorDimensionalitySchema),
    indexFullness: Type.Optional(
      Type.Number({
        description:
          'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
      }),
    ),
    namespaces: Type.Optional(Type.Record(Type.String(), IndexNamespaceStatsSchema)),
    totalVectorCount: Type.Optional(Type.Integer()),
  },
  { ref: 'DescribeIndexStatsResponse' },
)

export type DescribeIndexStatsResponse = Static<typeof DescribeIndexStatsResponseSchema>

export const EnvironmentSchema = Type.Union(
  [
    Type.Literal('us-west1-gcp'),
    Type.Literal('us-east1-gcp'),
    Type.Literal('eu-west1-gcp'),
    Type.Literal('us-east1-aws'),
  ],
  { ref: 'Environment' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const FetchRequestSchema = Type.Object(
  { ids: Type.Array(VectorIdSchema), namespace: Type.Optional(NamespaceNameSchema) },
  { ref: 'FetchRequest' },
)

export type FetchRequest = Static<typeof FetchRequestSchema>

export const VectorDataSchema = Type.Array(Type.Number(), {
  ref: 'VectorData',
  description:
    'Vector dense data. This should be the same length as the dimension of the index being queried.',
  examples: [[1, 2, 3]],
})

export type VectorData = Static<typeof VectorDataSchema>

export const FetchResponseSchema = Type.Object(
  {
    namespace: Type.Optional(NamespaceNameSchema),
    vectors: Type.Optional(Type.Record(Type.String(), VectorDataSchema)),
  },
  { ref: 'FetchResponse' },
)

export type FetchResponse = Static<typeof FetchResponseSchema>

export const IndexMetricSchema = Type.Union(
  [Type.Literal('euclidean'), Type.Literal('cosine'), Type.Literal('dotproduct')],
  { ref: 'IndexMetric', description: 'The vector similarity metric of the index' },
)

export type IndexMetric = Static<typeof IndexMetricSchema>

export const PodTypeSchema = Type.Union(
  [
    Type.Literal('s1.x1'),
    Type.Literal('s1.x2'),
    Type.Literal('s1.x4'),
    Type.Literal('s1.x8'),
    Type.Literal('p1.x1'),
    Type.Literal('p1.x2'),
    Type.Literal('p1.x4'),
    Type.Literal('p1.x8'),
    Type.Literal('p2.x1'),
    Type.Literal('p2.x2'),
    Type.Literal('p2.x4'),
    Type.Literal('p2.x8'),
  ],
  { ref: 'PodType', description: 'The pod type' },
)

export type PodType = Static<typeof PodTypeSchema>

export const IndexDatabaseSchema = Type.Object(
  {
    dimension: Type.Optional(VectorDimensionalitySchema),
    metric: Type.Optional(IndexMetricSchema),
    name: Type.Optional(IndexNameSchema),
    pod_type: Type.Optional(PodTypeSchema),
    pods: Type.Optional(Type.Integer({ minimum: 1 })),
    replicas: Type.Optional(Type.Integer({ minimum: 1 })),
    shards: Type.Optional(Type.Integer({ minimum: 1 })),
  },
  { ref: 'IndexDatabase' },
)

export type IndexDatabase = Static<typeof IndexDatabaseSchema>

export const IndexStateSchema = Type.Union(
  [
    Type.Literal('Initializing'),
    Type.Literal('ScalingUp'),
    Type.Literal('ScalingDown'),
    Type.Literal('Terminating'),
    Type.Literal('Ready'),
  ],
  { ref: 'IndexState', description: 'The current status of a index.', examples: ['Ready'] },
)

export type IndexState = Static<typeof IndexStateSchema>

export const IndexStatusSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    ready: Type.Optional(Type.Boolean()),
    state: Type.Optional(IndexStateSchema),
  },
  { ref: 'IndexStatus' },
)

export type IndexStatus = Static<typeof IndexStatusSchema>

export const IndexSchema = Type.Object(
  { database: Type.Optional(IndexDatabaseSchema), status: Type.Optional(IndexStatusSchema) },
  { ref: 'Index' },
)

export type Index = Static<typeof IndexSchema>

export const IndexConfigurationSchema = Type.Object(
  {
    pod_type: Type.Optional(PodTypeSchema),
    replicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The desired number of replicas for the index.',
        default: 1,
      }),
    ),
  },
  { ref: 'IndexConfiguration' },
)

export type IndexConfiguration = Static<typeof IndexConfigurationSchema>

export const IndexMetadataConfigSchema = Type.Object(
  { indexed: Type.Optional(Type.Array(Type.String(), { examples: [['hello']] })) },
  {
    ref: 'IndexMetadataConfig',
    description:
      "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
  },
)

export type IndexMetadataConfig = Static<typeof IndexMetadataConfigSchema>

export const IndexDefinitionSchema = Type.Object(
  {
    dimension: VectorDimensionalitySchema,
    metadata_config: Type.Optional(IndexMetadataConfigSchema),
    metric: Type.Optional(IndexMetricSchema),
    name: IndexNameSchema,
    pod_type: Type.Optional(PodTypeSchema),
    pods: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The number of pods for the index to use,including replicas.',
        default: 1,
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
        default: 1,
      }),
    ),
    source_collection: Type.Optional(CollectionNameSchema),
  },
  { ref: 'IndexDefinition' },
)

export type IndexDefinition = Static<typeof IndexDefinitionSchema>

export const IndexesListSchema = Type.Array(IndexNameSchema, { ref: 'IndexesList' })

export type IndexesList = Static<typeof IndexesListSchema>

export const VectorMetadataSchema = Type.Any({
  ref: 'VectorMetadata',
  examples: [{ hello: 'alpha' }],
})

export type VectorMetadata = Static<typeof VectorMetadataSchema>

export const SparseVectorDataSchema = Type.Object(
  {
    indices: Type.Array(Type.Integer(), {
      description: 'The indices of the sparse data.',
      examples: [[1]],
    }),
    values: Type.Array(Type.Number(), {
      description:
        'The corresponding values of the sparse data, which must be the same length as the indices.',
      examples: [[2]],
    }),
  },
  {
    ref: 'SparseVectorData',
    description:
      'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
  },
)

export type SparseVectorData = Static<typeof SparseVectorDataSchema>

export const QueryMatchSchema = Type.Object(
  {
    id: VectorIdSchema,
    metadata: Type.Optional(VectorMetadataSchema),
    score: Type.Optional(Type.Number()),
    sparseValues: Type.Optional(SparseVectorDataSchema),
    values: Type.Optional(VectorDataSchema),
  },
  { ref: 'QueryMatch' },
)

export type QueryMatch = Static<typeof QueryMatchSchema>

export const QueryRequestSchema = Type.Object(
  {
    filter: Type.Optional(VectorFilterSchema),
    id: Type.Optional(VectorIdSchema),
    includeMetadata: Type.Optional(Type.Boolean({ default: false })),
    includeValues: Type.Optional(Type.Boolean({ default: false })),
    namespace: Type.Optional(NamespaceNameSchema),
    sparseVector: Type.Optional(SparseVectorDataSchema),
    topK: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description: 'The number of results to return for each query.',
        default: 100,
      }),
    ),
    vector: Type.Optional(VectorDataSchema),
  },
  { ref: 'QueryRequest' },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const QueryResponseSchema = Type.Object(
  {
    matches: Type.Optional(Type.Array(QueryMatchSchema)),
    namespace: Type.Optional(NamespaceNameSchema),
  },
  { ref: 'QueryResponse' },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const UpdateRequestSchema = Type.Object(
  {
    id: Type.String({ description: "The vector's unique ID" }),
    namespace: Type.Optional(NamespaceNameSchema),
    setMetadata: Type.Optional(VectorMetadataSchema),
    sparseValues: Type.Optional(SparseVectorDataSchema),
    values: Type.Optional(VectorDataSchema),
  },
  { ref: 'UpdateRequest' },
)

export type UpdateRequest = Static<typeof UpdateRequestSchema>

export const UpdateResponseSchema = Type.Object({}, { ref: 'UpdateResponse' })

export type UpdateResponse = Static<typeof UpdateResponseSchema>

export const UpsertVectorSchema = Type.Object(
  {
    id: Type.Optional(VectorIdSchema),
    metadata: Type.Optional(VectorMetadataSchema),
    sparseValues: Type.Optional(SparseVectorDataSchema),
    values: Type.Optional(VectorDataSchema),
  },
  { ref: 'UpsertVector' },
)

export type UpsertVector = Static<typeof UpsertVectorSchema>

export const UpsertRequestSchema = Type.Object(
  { namespace: Type.Optional(NamespaceNameSchema), vectors: Type.Array(UpsertVectorSchema) },
  { ref: 'UpsertRequest' },
)

export type UpsertRequest = Static<typeof UpsertRequestSchema>

export const UpsertResponseSchema = Type.Object(
  { upsertedCount: Type.Optional(Type.Integer()) },
  { ref: 'UpsertResponse' },
)

export type UpsertResponse = Static<typeof UpsertResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'Api-Key', type: 'apiKey' }

export const BadRequestResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) } },
  description: 'Quota exceeded, or invalid parameters.',
}
export const CollectionNotFoundResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) } },
  description: 'Collection not found.',
}
export const IndexNotFoundResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) } },
  description: 'Index not found.',
}
export const InternalErrorResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) } },
  description: 'Internal error. Can be caused by invalid parameters.',
}
