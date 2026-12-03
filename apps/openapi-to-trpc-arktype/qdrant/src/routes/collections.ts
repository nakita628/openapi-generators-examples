import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasOperationsSchema,
  BatchErrorModeSchema,
  ClusterOperationsSchema,
  CollectionClusterInfoSchema,
  CollectionExistenceSchema,
  CollectionInfoSchema,
  CollectionParamsDiffSchema,
  CollectionsAliasesResponseSchema,
  CollectionsResponseSchema,
  CountResultSchema,
  ExtendedPointIdSchema,
  FacetResponseSchema,
  FilterSchema,
  GroupsResultSchema,
  HnswConfigDiffSchema,
  IdTrackerParamsSchema,
  LookupLocationSchema,
  OptimizationsResponseSchema,
  OptimizersConfigDiffSchema,
  OrderByInterfaceSchema,
  PayloadFieldSchemaSchema,
  PayloadSchema,
  PayloadStorageParamsSchema,
  PointInsertOperationsSchema,
  PointVectorsSchema,
  PointsSelectorSchema,
  PrefetchSchema,
  QuantizationConfigDiffSchema,
  QuantizationConfigSchema,
  QueryInterfaceSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  ReadConsistencySchema,
  RecordSchema,
  ReplicaStateSchema,
  ScrollResultSchema,
  SearchMatrixOffsetsResponseSchema,
  SearchMatrixPairsResponseSchema,
  SearchParamsSchema,
  ShardKeySchema,
  ShardKeySelectorSchema,
  ShardKeysResponseSchema,
  ShardSnapshotLocationSchema,
  ShardingMethodSchema,
  SnapshotDescriptionSchema,
  SnapshotPrioritySchema,
  SparseVectorParamsSchema,
  SparseVectorsConfigSchema,
  StrictModeConfigSchema,
  UpdateOperationSchema,
  UpdateResultSchema,
  UsageSchema,
  VectorNameConfigSchema,
  VectorsConfigDiffSchema,
  VectorsConfigSchema,
  WalConfigDiffSchema,
  WithLookupInterfaceSchema,
  WithPayloadInterfaceSchema,
  WithVectorSchema,
  WriteOrderingSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollectionsCollectionNameShards: t.procedure
    .input(type({ collection_name: 'string' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': ShardKeysResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShards: t.procedure
    .input(
      type({
        collection_name: 'string',
        'timeout?': 'number.integer >= 1',
        shard_key: ShardKeySchema,
        'shards_number?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'How many shards to create for this key If not specified, will use the default value from config',
        ),
        'replication_factor?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'How many replicas to create for each shard If not specified, will use the default value from config',
        ),
        'placement?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).array(),
        )
          .or('null')
          .describe(
            'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
          ),
        'initial_state?': type(ReplicaStateSchema)
          .or('unknown | null')
          .describe(
            'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsDelete: t.procedure
    .input(
      type({
        collection_name: 'string',
        'timeout?': 'number.integer >= 1',
        shard_key: ShardKeySchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollections: t.procedure
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionsResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(type({ collection_name: 'string' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionName: t.procedure
    .input(
      type({
        collection_name: 'string',
        'timeout?': 'number.integer >= 1',
        'vectors?': VectorsConfigSchema,
        'shard_number?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
        ),
        'sharding_method?': type(ShardingMethodSchema)
          .or('unknown | null')
          .describe(
            'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
          ),
        'replication_factor?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe('Number of shards replicas. Default is 1 Minimum is 1'),
        'write_consistency_factor?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
        ),
        'on_disk_payload?': type('boolean | null').describe(
          "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
        ),
        'payload?': type(PayloadStorageParamsSchema)
          .or('unknown | null')
          .describe('Configuration of the payload storage'),
        'id_tracker?': type(IdTrackerParamsSchema)
          .or('unknown | null')
          .describe('Configuration of the point id tracker'),
        'hnsw_config?': type(HnswConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for HNSW index. If none - values from service configuration file are used.',
          ),
        'wal_config?': type(WalConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for WAL. If none - values from service configuration file are used.',
          ),
        'optimizers_config?': type(OptimizersConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for Optimizers.  If none - values from service configuration file are used.',
          ),
        'quantization_config?': type(QuantizationConfigSchema)
          .or('unknown | null')
          .describe('Quantization parameters. If none - quantization is disabled.'),
        'sparse_vectors?': type(type({ '[string]': SparseVectorParamsSchema }))
          .or('null')
          .describe('Sparse vector data config.'),
        'strict_mode_config?': type(StrictModeConfigSchema)
          .or('unknown | null')
          .describe('Strict-mode config.'),
        'metadata?': type(PayloadSchema)
          .or('unknown | null')
          .describe(
            'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(type({ collection_name: 'string', 'timeout?': 'number.integer >= 1' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
    .input(
      type({
        collection_name: 'string',
        'timeout?': 'number.integer >= 1',
        'vectors?': type(VectorsConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
          ),
        'optimizers_config?': type(OptimizersConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
          ),
        'params?': type(CollectionParamsDiffSchema)
          .or('unknown | null')
          .describe('Collection base params. If none - it is left unchanged.'),
        'hnsw_config?': type(HnswConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'HNSW parameters to update for the collection index. If none - it is left unchanged.',
          ),
        'quantization_config?': type(QuantizationConfigDiffSchema)
          .or('unknown | null')
          .describe('Quantization parameters to update. If none - it is left unchanged.'),
        'sparse_vectors?': type(SparseVectorsConfigSchema)
          .or('unknown | null')
          .describe('Map of sparse vector data parameters to update for each sparse vector.'),
        'strict_mode_config?': type(StrictModeConfigSchema).or('unknown | null'),
        'metadata?': type(PayloadSchema)
          .or('unknown | null')
          .describe(
            'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsAliases: t.procedure
    .input(
      type({ 'timeout?': 'number.integer >= 1', actions: type(AliasOperationsSchema).array() }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameIndex: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        field_name: 'string',
        'field_schema?': type(PayloadFieldSchemaSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameExists: t.procedure
    .input(type({ collection_name: 'string' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionExistenceSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameIndexFieldName: t.procedure
    .input(
      type({
        collection_name: 'string',
        field_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      type({
        collection_name: 'string',
        vector_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        body: VectorNameConfigSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      type({
        collection_name: 'string',
        vector_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameCluster: t.procedure
    .input(type({ collection_name: 'string' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionClusterInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameCluster: t.procedure
    .input(
      type({
        collection_name: 'string',
        'timeout?': 'number.integer >= 1',
        body: ClusterOperationsSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameOptimizations: t.procedure
    .input(
      type({
        collection_name: 'string',
        'with?': 'string',
        'completed_limit?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': OptimizationsResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameAliases: t.procedure
    .input(type({ collection_name: 'string' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionsAliasesResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshotsUpload: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'priority?': SnapshotPrioritySchema,
        'checksum?': 'string',
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameSnapshotsRecover: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        location: type('string.url').describe(
          'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
        ),
        'priority?': type(SnapshotPrioritySchema)
          .or('unknown | null')
          .describe(
            'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
          ),
        'checksum?': type('string | null').describe(
          'Optional SHA256 checksum to verify snapshot integrity before recovery.',
        ),
        'api_key?': type('string | null').describe(
          'Optional API key used when fetching the snapshot from a remote URL.',
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshots: t.procedure
    .input(type({ collection_name: 'string' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(SnapshotDescriptionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshots: t.procedure
    .input(type({ collection_name: 'string', 'wait?': 'boolean' }))
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(type({ collection_name: 'string', snapshot_name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(type({ collection_name: 'string', snapshot_name: 'string', 'wait?': 'boolean' }))
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshot: t.procedure
    .input(type({ collection_name: 'string', shard_id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshotsUpload: t.procedure
    .input(
      type({
        collection_name: 'string',
        shard_id: 'number.integer',
        'wait?': 'boolean',
        'priority?': SnapshotPrioritySchema,
        'checksum?': 'string',
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShardsShardIdSnapshotsRecover: t.procedure
    .input(
      type({
        collection_name: 'string',
        shard_id: 'number.integer',
        'wait?': 'boolean',
        location: ShardSnapshotLocationSchema,
        'priority?': type(SnapshotPrioritySchema).or('unknown | null'),
        'checksum?': type('string | null').describe(
          'Optional SHA256 checksum to verify snapshot integrity before recovery.',
        ),
        'api_key?': type('string | null').describe(
          'Optional API key used when fetching the snapshot from a remote URL.',
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(type({ collection_name: 'string', shard_id: 'number.integer' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(SnapshotDescriptionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(type({ collection_name: 'string', shard_id: 'number.integer', 'wait?': 'boolean' }))
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(type({ collection_name: 'string', shard_id: 'number.integer', snapshot_name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(
      type({
        collection_name: 'string',
        shard_id: 'number.integer',
        snapshot_name: 'string',
        'wait?': 'boolean',
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNamePointsId: t.procedure
    .input(
      type({
        collection_name: 'string',
        id: ExtendedPointIdSchema,
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': RecordSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePoints: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        body: PointInsertOperationsSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePoints: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        ids: type(ExtendedPointIdSchema).array().describe('Look for points with ids'),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Select which payload to return with the response. Default is true.'),
        'with_vector?': WithVectorSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(RecordSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsDelete: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        body: PointsSelectorSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsVectors: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        points: type(type(PointVectorsSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Points with named vectors'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'update_filter?': type(FilterSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsVectorsDelete: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Deletes values from each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Deletes values from points that satisfy this filter condition'),
        vector: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Vector names'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        payload: PayloadSchema,
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Assigns payload to each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Assigns payload to each point that satisfy this filter condition'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'key?': type('string | null').describe(
          'Assigns payload to each point that satisfy this path of property',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        payload: PayloadSchema,
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Assigns payload to each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Assigns payload to each point that satisfy this filter condition'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'key?': type('string | null').describe(
          'Assigns payload to each point that satisfy this path of property',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadDelete: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        keys: type('string[]').describe('List of payload keys to remove from payload'),
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Deletes values from each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Deletes values from points that satisfy this filter condition'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadClear: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        body: PointsSelectorSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsBatch: t.procedure
    .input(
      type({
        collection_name: 'string',
        'wait?': 'boolean',
        'ordering?': WriteOrderingSchema,
        'timeout?': 'number.integer >= 1',
        operations: type(UpdateOperationSchema).array(),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(UpdateResultSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsScroll: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'offset?': type(ExtendedPointIdSchema)
          .or('unknown | null')
          .describe('Start ID to read points from.'),
        'limit?': type('number.integer >= 1 | null').describe('Page size. Default: 10'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe(
            'Look only for points which satisfies this conditions. If not provided - all points.',
          ),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Select which payload to return with the response. Default is true.'),
        'with_vector?': WithVectorSchema,
        'order_by?': type(OrderByInterfaceSchema)
          .or('unknown | null')
          .describe('Order the records by a payload field.'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': ScrollResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsCount: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Look only for points which satisfies this conditions'),
        'exact?': type('boolean').describe(
          'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CountResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameFacet: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        key: type('string').describe('Payload key to use for faceting.'),
        'limit?': type('number.integer >= 1 | null').describe(
          'Max number of hits to return. Default is 10.',
        ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Filter conditions - only consider points that satisfy these conditions.'),
        'exact?': type('boolean | null').describe(
          'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': FacetResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQuery: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'prefetch?': type(type(PrefetchSchema).or(type(PrefetchSchema).array()))
          .or('unknown | null')
          .describe(
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          ),
        'query?': type(QueryInterfaceSchema)
          .or('unknown | null')
          .describe(
            'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
          ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe(
            'Filter conditions - return only those points that satisfy the specified conditions.',
          ),
        'params?': type(SearchParamsSchema)
          .or('unknown | null')
          .describe('Search params for when there is no prefetch'),
        'score_threshold?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Return points with scores better than this threshold.'),
        'limit?': type('number.integer >= 1 | null').describe(
          'Max number of points to return. Default is 10.',
        ),
        'offset?': type('number.integer >= 0 | null').describe(
          'Offset of the result. Skip this many points. Default is 0',
        ),
        'with_vector?': type(WithVectorSchema)
          .or('unknown | null')
          .describe(
            'Options for specifying which vectors to include into the response. Default is false.',
          ),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Options for specifying which payload to include or not. Default is false.'),
        'lookup_from?': type(LookupLocationSchema)
          .or('unknown | null')
          .describe(
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': QueryResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryBatch: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        searches: type(QueryRequestSchema).array(),
        'on_error?': type(BatchErrorModeSchema)
          .or('unknown | null')
          .describe('What to do if one of the queries in the batch fails. Default: `fail_batch`'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(QueryResponseSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryGroups: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'prefetch?': type(type(PrefetchSchema).or(type(PrefetchSchema).array()))
          .or('unknown | null')
          .describe(
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          ),
        'query?': type(QueryInterfaceSchema)
          .or('unknown | null')
          .describe(
            'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
          ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe(
            'Filter conditions - return only those points that satisfy the specified conditions.',
          ),
        'params?': type(SearchParamsSchema)
          .or('unknown | null')
          .describe('Search params for when there is no prefetch'),
        'score_threshold?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Return points with scores better than this threshold.'),
        'with_vector?': type(WithVectorSchema)
          .or('unknown | null')
          .describe(
            'Options for specifying which vectors to include into the response. Default is false.',
          ),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Options for specifying which payload to include or not. Default is false.'),
        'lookup_from?': type(LookupLocationSchema)
          .or('unknown | null')
          .describe(
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          ),
        group_by: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
          ),
        'group_size?': type('number.integer >= 1 | null').describe(
          'Maximum amount of points to return per group. Default is 3.',
        ),
        'limit?': type('number.integer >= 1 | null').describe(
          'Maximum amount of groups to return. Default is 10.',
        ),
        'with_lookup?': type(WithLookupInterfaceSchema)
          .or('unknown | null')
          .describe('Look for points in another collection using the group ids'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': GroupsResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixPairs: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Look only for points which satisfies this conditions'),
        'sample?': type('number.integer >= 2 | null').describe(
          'How many points to select and search within. Default is 10.',
        ),
        'limit?': type('number.integer >= 1 | null').describe(
          'How many neighbours per sample to find. Default is 3.',
        ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SearchMatrixPairsResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixOffsets: t.procedure
    .input(
      type({
        collection_name: 'string',
        'consistency?': ReadConsistencySchema,
        'timeout?': 'number.integer >= 1',
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Look only for points which satisfies this conditions'),
        'sample?': type('number.integer >= 2 | null').describe(
          'How many points to select and search within. Default is 10.',
        ),
        'limit?': type('number.integer >= 1 | null').describe(
          'How many neighbours per sample to find. Default is 3.',
        ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SearchMatrixOffsetsResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
