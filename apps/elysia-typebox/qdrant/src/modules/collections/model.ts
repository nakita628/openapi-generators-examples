import { t, type UnwrapSchema } from 'elysia'
import {
  CollectionClusterInfoSchema,
  CollectionExistenceSchema,
  CollectionInfoSchema,
  CollectionsAliasesResponseSchema,
  CollectionsResponseSchema,
  CountResultSchema,
  FacetResponseSchema,
  GroupsResultSchema,
  OptimizationsResponseSchema,
  QueryResponseSchema,
  RecordSchema,
  ScrollResultSchema,
  SearchMatrixOffsetsResponseSchema,
  SearchMatrixPairsResponseSchema,
  ShardKeysResponseSchema,
  SnapshotDescriptionSchema,
  UpdateResultSchema,
  UsageSchema,
} from '../../components/schemas'

export const CollectionsModel = {
  list_shard_keysParams: t.Object({ collection_name: t.String() }),
  list_shard_keysResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(ShardKeysResponseSchema),
  }),
  create_shard_keyParams: t.Object({ collection_name: t.String() }),
  create_shard_keyQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  create_shard_keyResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  delete_shard_keyParams: t.Object({ collection_name: t.String() }),
  delete_shard_keyQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_shard_keyResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  get_collectionsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CollectionsResponseSchema),
  }),
  get_collectionParams: t.Object({ collection_name: t.String() }),
  get_collectionResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CollectionInfoSchema),
  }),
  create_collectionParams: t.Object({ collection_name: t.String() }),
  create_collectionQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  create_collectionResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  delete_collectionParams: t.Object({ collection_name: t.String() }),
  delete_collectionQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_collectionResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  update_collectionParams: t.Object({ collection_name: t.String() }),
  update_collectionQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  update_collectionResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  update_aliasesQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  update_aliasesResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  create_field_indexParams: t.Object({ collection_name: t.String() }),
  create_field_indexQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  create_field_indexResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  collection_existsParams: t.Object({ collection_name: t.String() }),
  collection_existsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CollectionExistenceSchema),
  }),
  delete_field_indexParams: t.Object({ collection_name: t.String(), field_name: t.String() }),
  delete_field_indexQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_field_indexResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  create_vector_nameParams: t.Object({ collection_name: t.String(), vector_name: t.String() }),
  create_vector_nameQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  create_vector_nameResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  delete_vector_nameParams: t.Object({ collection_name: t.String(), vector_name: t.String() }),
  delete_vector_nameQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_vector_nameResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  collection_cluster_infoParams: t.Object({ collection_name: t.String() }),
  collection_cluster_infoResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CollectionClusterInfoSchema),
  }),
  update_collection_clusterParams: t.Object({ collection_name: t.String() }),
  update_collection_clusterQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  update_collection_clusterResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  get_optimizationsParams: t.Object({ collection_name: t.String() }),
  get_optimizationsQuery: t.Object({
    with: t.Optional(t.String()),
    completed_limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 16 })),
  }),
  get_optimizationsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(OptimizationsResponseSchema),
  }),
  get_collection_aliasesParams: t.Object({ collection_name: t.String() }),
  get_collection_aliasesResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CollectionsAliasesResponseSchema),
  }),
  recover_from_uploaded_snapshotParams: t.Object({ collection_name: t.String() }),
  recover_from_uploaded_snapshotQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    priority: t.Optional(
      t.UnionEnum(['no_sync', 'snapshot', 'replica'], {
        description:
          'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
        default: undefined,
      }),
    ),
    checksum: t.Optional(t.String()),
  }),
  recover_from_uploaded_snapshotBody: t.Form({ snapshot: t.Optional(t.File()) }),
  recover_from_uploaded_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  recover_from_uploaded_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  recover_from_snapshotParams: t.Object({ collection_name: t.String() }),
  recover_from_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  recover_from_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  recover_from_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  list_snapshotsParams: t.Object({ collection_name: t.String() }),
  list_snapshotsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Array(SnapshotDescriptionSchema)),
  }),
  create_snapshotParams: t.Object({ collection_name: t.String() }),
  create_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  create_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(SnapshotDescriptionSchema),
  }),
  create_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  get_snapshotParams: t.Object({ collection_name: t.String(), snapshot_name: t.String() }),
  delete_snapshotParams: t.Object({ collection_name: t.String(), snapshot_name: t.String() }),
  delete_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  delete_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  delete_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  stream_shard_snapshotParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  recover_shard_from_uploaded_snapshotParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  recover_shard_from_uploaded_snapshotQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    priority: t.Optional(
      t.UnionEnum(['no_sync', 'snapshot', 'replica'], {
        description:
          'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
        default: undefined,
      }),
    ),
    checksum: t.Optional(t.String()),
  }),
  recover_shard_from_uploaded_snapshotBody: t.Form({ snapshot: t.Optional(t.File()) }),
  recover_shard_from_uploaded_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  recover_shard_from_uploaded_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  recover_shard_from_snapshotParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  recover_shard_from_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  recover_shard_from_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  recover_shard_from_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  list_shard_snapshotsParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  list_shard_snapshotsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Array(SnapshotDescriptionSchema)),
  }),
  create_shard_snapshotParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  create_shard_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  create_shard_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(SnapshotDescriptionSchema),
  }),
  create_shard_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  get_shard_snapshotParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
    snapshot_name: t.String(),
  }),
  delete_shard_snapshotParams: t.Object({
    collection_name: t.String(),
    shard_id: t.Integer({ maximum: 9007199254740991 }),
    snapshot_name: t.String(),
  }),
  delete_shard_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  delete_shard_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  delete_shard_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  get_pointParams: t.Object({
    collection_name: t.String(),
    id: t.Union(
      [
        t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991, example: 42 }),
        t.String({ format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' }),
      ],
      { description: 'Type, used for specifying point ID in user interface' },
    ),
  }),
  get_pointQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  get_pointResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(RecordSchema),
  }),
  upsert_pointsParams: t.Object({ collection_name: t.String() }),
  upsert_pointsQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  upsert_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  get_pointsParams: t.Object({ collection_name: t.String() }),
  get_pointsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  get_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Array(RecordSchema)),
  }),
  delete_pointsParams: t.Object({ collection_name: t.String() }),
  delete_pointsQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  update_vectorsParams: t.Object({ collection_name: t.String() }),
  update_vectorsQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  update_vectorsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  delete_vectorsParams: t.Object({ collection_name: t.String() }),
  delete_vectorsQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_vectorsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  overwrite_payloadParams: t.Object({ collection_name: t.String() }),
  overwrite_payloadQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  overwrite_payloadResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  set_payloadParams: t.Object({ collection_name: t.String() }),
  set_payloadQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  set_payloadResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  delete_payloadParams: t.Object({ collection_name: t.String() }),
  delete_payloadQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  delete_payloadResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  clear_payloadParams: t.Object({ collection_name: t.String() }),
  clear_payloadQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  clear_payloadResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(UpdateResultSchema),
  }),
  batch_updateParams: t.Object({ collection_name: t.String() }),
  batch_updateQuery: t.Object({
    wait: t.Optional(t.Boolean()),
    ordering: t.Optional(
      t.UnionEnum(['weak', 'medium', 'strong'], {
        description:
          'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
        default: undefined,
      }),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  batch_updateResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Array(UpdateResultSchema)),
  }),
  scroll_pointsParams: t.Object({ collection_name: t.String() }),
  scroll_pointsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  scroll_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(ScrollResultSchema),
  }),
  count_pointsParams: t.Object({ collection_name: t.String() }),
  count_pointsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  count_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(CountResultSchema),
  }),
  facetParams: t.Object({ collection_name: t.String() }),
  facetQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  facetResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(FacetResponseSchema),
  }),
  query_pointsParams: t.Object({ collection_name: t.String() }),
  query_pointsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  query_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(QueryResponseSchema),
  }),
  query_batch_pointsParams: t.Object({ collection_name: t.String() }),
  query_batch_pointsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  query_batch_pointsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Array(QueryResponseSchema)),
  }),
  query_points_groupsParams: t.Object({ collection_name: t.String() }),
  query_points_groupsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  query_points_groupsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(GroupsResultSchema),
  }),
  search_matrix_pairsParams: t.Object({ collection_name: t.String() }),
  search_matrix_pairsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  search_matrix_pairsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(SearchMatrixPairsResponseSchema),
  }),
  search_matrix_offsetsParams: t.Object({ collection_name: t.String() }),
  search_matrix_offsetsQuery: t.Object({
    consistency: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
          t.UnionEnum(['majority', 'quorum', 'all'], {
            description:
              '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
            default: undefined,
          }),
        ],
        {
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        },
      ),
    ),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  search_matrix_offsetsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(SearchMatrixOffsetsResponseSchema),
  }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
