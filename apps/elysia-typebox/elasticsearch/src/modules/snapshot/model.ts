import { t, type UnwrapSchema } from 'elysia'
import {
  TypesByteSizeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitNanosSchema,
  TypesExpandWildcardsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesMetadataSchema,
  IndicesTypesIndexSettingsSchema,
  SearchableSnapshotsMountMountedSnapshotSchema,
  SnapshotTypesRepositorySchema,
  SnapshotTypesSnapshotInfoSchema,
  SnapshotTypesStatusSchema,
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotGetSnapshotResponseItemSchema,
  SnapshotRepositoryAnalyzeDetailsInfoSchema,
  SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema,
  SnapshotRepositoryAnalyzeSummaryInfoSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
} from '../../components/schemas'

export const SnapshotModel = {
  searchableSnapshotsMountParams: t.Object({ repository: t.String(), snapshot: t.String() }),
  searchableSnapshotsMountQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    storage: t.Optional(t.UnionEnum(['full_copy', 'shared_cache'], { default: undefined })),
  }),
  searchableSnapshotsMountBody: t.Object({
    index: TypesIndexNameSchema,
    renamed_index: t.Optional(TypesIndexNameSchema),
    index_settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'The settings that should be added to the index when it is mounted.',
      }),
    ),
    ignore_index_settings: t.Optional(
      t.Array(t.String(), {
        description:
          'The names of settings that should be removed from the index when it is mounted.',
      }),
    ),
  }),
  searchableSnapshotsMountResponse200: t.Object({
    snapshot: SearchableSnapshotsMountMountedSnapshotSchema,
  }),
  snapshotCleanupRepositoryParams: t.Object({ repository: t.String() }),
  snapshotCleanupRepositoryQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotCleanupRepositoryResponse200: t.Object({
    results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  }),
  snapshotCloneParams: t.Object({
    repository: t.String(),
    snapshot: t.String(),
    target_snapshot: t.String(),
  }),
  snapshotCloneQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotCloneBody: t.Object({
    indices: t.String({
      description:
        'A comma-separated list of indices to include in the snapshot.\nMulti-target syntax is supported.',
    }),
  }),
  snapshotGetParams: t.Object({
    repository: t.String(),
    snapshot: t.Union([t.String(), t.Array(t.String())]),
  }),
  snapshotGetQuery: t.Object({
    after: t.Optional(t.String()),
    from_sort_value: t.Optional(t.String()),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    index_details: t.Optional(t.Boolean({ default: false })),
    index_names: t.Optional(t.Boolean({ default: true })),
    include_repository: t.Optional(t.Boolean({ default: true })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    offset: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: -1 })),
    slm_policy_filter: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(
        [
          'start_time',
          'duration',
          'name',
          'index_count',
          'repository',
          'shard_count',
          'failed_shard_count',
        ],
        { default: undefined },
      ),
    ),
    state: t.Optional(
      t.Union([
        t.UnionEnum(['IN_PROGRESS', 'SUCCESS', 'FAILED', 'PARTIAL', 'INCOMPATIBLE'], {
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(['IN_PROGRESS', 'SUCCESS', 'FAILED', 'PARTIAL', 'INCOMPATIBLE'], {
            default: undefined,
          }),
        ),
      ]),
    ),
    verbose: t.Optional(t.Boolean({ default: true })),
  }),
  snapshotGetResponse200: t.Object({
    remaining: t.Number({
      description:
        'The number of remaining snapshots that were not returned due to size limits and that can be fetched by additional requests using the `next` field value.',
    }),
    total: t.Number({
      description:
        'The total number of snapshots that match the request when ignoring the size limit or `after` query parameter.',
    }),
    next: t.Optional(
      t.String({
        description:
          'If the request contained a size limit and there might be more results, a `next` field will be added to the response.\nIt can be used as the `after` query parameter to fetch additional results.',
      }),
    ),
    responses: t.Optional(t.Array(SnapshotGetSnapshotResponseItemSchema)),
    snapshots: t.Optional(t.Array(SnapshotTypesSnapshotInfoSchema)),
  }),
  snapshotCreateParams: t.Object({ repository: t.String(), snapshot: t.String() }),
  snapshotCreateQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  snapshotCreateBody: t.Object({
    expand_wildcards: t.Optional(TypesExpandWildcardsSchema),
    feature_states: t.Optional(
      t.Array(t.String(), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
        },
        description:
          'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
      }),
    ),
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
        default: false,
      }),
    ),
    include_global_state: t.Optional(
      t.Boolean({
        description:
          'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
        default: true,
      }),
    ),
    indices: t.Optional(TypesIndicesSchema),
    metadata: t.Optional(TypesMetadataSchema),
    partial: t.Optional(
      t.Boolean({
        description:
          'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
        default: false,
      }),
    ),
  }),
  snapshotCreateResponse200: t.Object({
    accepted: t.Optional(
      t.Boolean({
        description:
          'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
      }),
    ),
    snapshot: t.Optional(SnapshotTypesSnapshotInfoSchema),
  }),
  snapshotCreate1Params: t.Object({ repository: t.String(), snapshot: t.String() }),
  snapshotCreate1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  snapshotCreate1Body: t.Object({
    expand_wildcards: t.Optional(TypesExpandWildcardsSchema),
    feature_states: t.Optional(
      t.Array(t.String(), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
        },
        description:
          'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
      }),
    ),
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
        default: false,
      }),
    ),
    include_global_state: t.Optional(
      t.Boolean({
        description:
          'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
        default: true,
      }),
    ),
    indices: t.Optional(TypesIndicesSchema),
    metadata: t.Optional(TypesMetadataSchema),
    partial: t.Optional(
      t.Boolean({
        description:
          'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
        default: false,
      }),
    ),
  }),
  snapshotCreate1Response200: t.Object({
    accepted: t.Optional(
      t.Boolean({
        description:
          'Equals `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`',
      }),
    ),
    snapshot: t.Optional(SnapshotTypesSnapshotInfoSchema),
  }),
  snapshotDeleteParams: t.Object({
    repository: t.String(),
    snapshot: t.Union([t.String(), t.Array(t.String())]),
  }),
  snapshotDeleteQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  snapshotGetRepository1Params: t.Object({
    repository: t.Union([t.String(), t.Array(t.String())]),
  }),
  snapshotGetRepository1Query: t.Object({
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotGetRepository1Response200: t.Record(t.String(), SnapshotTypesRepositorySchema),
  snapshotCreateRepositoryParams: t.Object({ repository: t.String() }),
  snapshotCreateRepositoryQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    verify: t.Optional(t.Boolean({ default: true })),
  }),
  snapshotCreateRepository1Params: t.Object({ repository: t.String() }),
  snapshotCreateRepository1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    verify: t.Optional(t.Boolean({ default: true })),
  }),
  snapshotDeleteRepositoryParams: t.Object({
    repository: t.Union([t.String(), t.Array(t.String())]),
  }),
  snapshotDeleteRepositoryQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotGetRepositoryQuery: t.Object({
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotGetRepositoryResponse200: t.Record(t.String(), SnapshotTypesRepositorySchema),
  snapshotRepositoryAnalyzeParams: t.Object({ repository: t.String() }),
  snapshotRepositoryAnalyzeQuery: t.Object({
    blob_count: t.Optional(t.Number({ default: 100 })),
    check_overwrite_protection: t.Optional(t.Boolean({ default: true })),
    concurrency: t.Optional(t.Number({ default: 10 })),
    detailed: t.Optional(t.Boolean({ default: false })),
    early_read_node_count: t.Optional(t.Number({ default: 2 })),
    max_blob_size: t.Optional(t.Union([t.Number(), t.String()])),
    max_total_data_size: t.Optional(t.Union([t.Number(), t.String()])),
    rare_action_probability: t.Optional(t.Number({ default: 0.02 })),
    rarely_abort_writes: t.Optional(t.Boolean({ default: true })),
    read_node_count: t.Optional(t.Number({ default: 10 })),
    register_operation_count: t.Optional(t.Number({ default: 10 })),
    seed: t.Optional(t.Number()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotRepositoryAnalyzeResponse200: t.Object({
    blob_count: t.Number({
      description: 'The number of blobs written to the repository during the test.',
    }),
    blob_path: t.String({
      description:
        'The path in the repository under which all the blobs were written during the test.',
    }),
    concurrency: t.Number({
      description: 'The number of write operations performed concurrently during the test.',
    }),
    coordinating_node: SnapshotRepositoryAnalyzeSnapshotNodeInfoSchema,
    delete_elapsed: TypesDurationSchema,
    delete_elapsed_nanos: TypesDurationValueUnitNanosSchema,
    details: SnapshotRepositoryAnalyzeDetailsInfoSchema,
    early_read_node_count: t.Number({
      description:
        'The limit on the number of nodes on which early read operations were performed after writing each blob.',
    }),
    issues_detected: t.Array(t.String(), {
      description:
        'A list of correctness issues detected, which is empty if the API succeeded.\nIt is included to emphasize that a successful response does not guarantee correct behaviour in future.',
    }),
    listing_elapsed: TypesDurationSchema,
    listing_elapsed_nanos: TypesDurationValueUnitNanosSchema,
    max_blob_size: TypesByteSizeSchema,
    max_blob_size_bytes: t.Number({
      description: 'The limit, in bytes, on the size of a blob written during the test.',
    }),
    max_total_data_size: TypesByteSizeSchema,
    max_total_data_size_bytes: t.Number({
      description: 'The limit, in bytes, on the total size of all blob written during the test.',
    }),
    rare_action_probability: t.Number({
      description: 'The probability of performing rare actions during the test.',
    }),
    read_node_count: t.Number({
      description:
        'The limit on the number of nodes on which read operations were performed after writing each blob.',
    }),
    repository: t.String({
      description: 'The name of the repository that was the subject of the analysis.',
    }),
    seed: t.Number({
      description:
        'The seed for the pseudo-random number generator used to generate the operations used during the test.',
    }),
    summary: SnapshotRepositoryAnalyzeSummaryInfoSchema,
  }),
  snapshotRepositoryVerifyIntegrityParams: t.Object({
    repository: t.Union([t.String(), t.Array(t.String())]),
  }),
  snapshotRepositoryVerifyIntegrityQuery: t.Object({
    blob_thread_pool_concurrency: t.Optional(t.Number({ default: 1 })),
    index_snapshot_verification_concurrency: t.Optional(t.Number({ default: 1 })),
    index_verification_concurrency: t.Optional(t.Number({ default: 0 })),
    max_bytes_per_sec: t.Optional(t.String({ default: '10mb' })),
    max_failed_shard_snapshots: t.Optional(t.Number({ default: 10000 })),
    meta_thread_pool_concurrency: t.Optional(t.Number({ default: 0 })),
    snapshot_verification_concurrency: t.Optional(t.Number({ default: 0 })),
    verify_blob_contents: t.Optional(t.Boolean({ default: false })),
  }),
  snapshotRepositoryVerifyIntegrityResponse200: t.Object({}),
  snapshotRestoreParams: t.Object({ repository: t.String(), snapshot: t.String() }),
  snapshotRestoreQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  snapshotRestoreBody: t.Object({
    feature_states: t.Optional(
      t.Array(t.String(), {
        externalDocs: {
          url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
        },
        description:
          'The feature states to restore.\nIf `include_global_state` is `true`, the request restores all feature states in the snapshot by default.\nIf `include_global_state` is `false`, the request restores no feature states by default.\nNote that specifying an empty array will result in the default behavior.\nTo restore no feature states, regardless of the `include_global_state` value, specify an array containing only the value `none` (`["none"]`).',
      }),
    ),
    ignore_index_settings: t.Optional(
      t.Array(t.String(), {
        description:
          "The index settings to not restore from the snapshot.\nYou can't use this option to ignore `index.number_of_shards`.\n\nFor data streams, this option applies only to restored backing indices.\nNew backing indices are configured using the data stream's matching index template.",
      }),
    ),
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          "If `true`, the request ignores any index or data stream in indices that's missing from the snapshot.\nIf `false`, the request returns an error for any missing index or data stream.",
        default: false,
      }),
    ),
    include_aliases: t.Optional(
      t.Boolean({
        description:
          'If `true`, the request restores aliases for any restored data streams and indices.\nIf `false`, the request doesn’t restore aliases.',
        default: true,
      }),
    ),
    include_global_state: t.Optional(
      t.Boolean({
        description:
          'If `true`, restore the cluster state. The cluster state includes:\n\n* Persistent cluster settings\n* Index templates\n* Legacy index templates\n* Ingest pipelines\n* Index lifecycle management (ILM) policies\n* Stored scripts\n* For snapshots taken after 7.12.0, feature states\n\nIf `include_global_state` is `true`, the restore operation merges the legacy index templates in your cluster with the templates contained in the snapshot, replacing any existing ones whose name matches one in the snapshot.\nIt completely removes all persistent settings, non-legacy index templates, ingest pipelines, and ILM lifecycle policies that exist in your cluster and replaces them with the corresponding items from the snapshot.\n\nUse the `feature_states` parameter to configure how feature states are restored.\n\nIf `include_global_state` is `true` and a snapshot was created without a global state then the restore request will fail.',
        default: false,
      }),
    ),
    index_settings: t.Optional(IndicesTypesIndexSettingsSchema),
    indices: t.Optional(TypesIndicesSchema),
    partial: t.Optional(
      t.Boolean({
        description:
          'If `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available.\n\nIf true, it allows restoring a partial snapshot of indices with unavailable shards.\nOnly shards that were successfully included in the snapshot will be restored.\nAll missing shards will be recreated as empty.',
        default: false,
      }),
    ),
    rename_pattern: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.oracle.com/javase/8/docs/api/java/util/regex/Matcher.html#appendReplacement-java.lang.StringBuffer-java.lang.String-',
        },
        description:
          'A rename pattern to apply to restored data streams and indices.\nData streams and indices matching the rename pattern will be renamed according to `rename_replacement`.\n\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text, according to the `appendReplacement` logic.',
      }),
    ),
    rename_replacement: t.Optional(
      t.String({
        description: 'The rename replacement string that is used with the `rename_pattern`.',
      }),
    ),
    restore_over_existing: t.Optional(
      t.Boolean({
        description:
          "If `true`, the request can restore over destination indices and data streams that already exist, without closing or deleting them first.\nAn open destination index is closed and restored over in a single step.\nA destination data stream is deleted, together with its backing and failure store indices, and recreated from the snapshot.\n\nIt can't be combined with `rename_pattern`, `rename_replacement`, `include_global_state`, or `partial`.",
        default: false,
      }),
    ),
  }),
  snapshotRestoreResponse200: t.Object({
    accepted: t.Optional(t.Boolean()),
    snapshot: t.Optional(SnapshotRestoreSnapshotRestoreSchema),
  }),
  snapshotStatusQuery: t.Object({
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotStatusResponse200: t.Object({ snapshots: t.Array(SnapshotTypesStatusSchema) }),
  snapshotStatus1Params: t.Object({ repository: t.String() }),
  snapshotStatus1Query: t.Object({
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotStatus1Response200: t.Object({ snapshots: t.Array(SnapshotTypesStatusSchema) }),
  snapshotStatus2Params: t.Object({
    repository: t.String(),
    snapshot: t.Union([t.String(), t.Array(t.String())]),
  }),
  snapshotStatus2Query: t.Object({
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotStatus2Response200: t.Object({ snapshots: t.Array(SnapshotTypesStatusSchema) }),
  snapshotVerifyRepositoryParams: t.Object({ repository: t.String() }),
  snapshotVerifyRepositoryQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  snapshotVerifyRepositoryResponse200: t.Object({
    nodes: t.Record(t.String(), SnapshotVerifyRepositoryCompactNodeInfoSchema, {
      description:
        'Information about the nodes connected to the snapshot repository.\nThe key is the ID of the node.',
    }),
  }),
} as const

export type SnapshotModel = {
  [k in keyof typeof SnapshotModel]: UnwrapSchema<(typeof SnapshotModel)[k]>
}
