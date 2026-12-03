import { t, type UnwrapSchema } from 'elysia'
import {
  CommonIndicesSchema,
  CommonMetadataSchema,
  IndicesCommonIndexSettingsSchema,
  SnapshotCommonRepositorySchema,
  SnapshotCommonRepositorySettingsSchema,
  SnapshotCommonSnapshotInfoSchema,
  SnapshotCommonSnapshotStatusSchema,
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
} from '../../components/schemas'

export const SnapshotModel = {
  snapshotGetRepository0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotGetRepository0Response200: t.Record(t.String(), SnapshotCommonRepositorySchema),
  snapshotStatus0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotStatus0Response200: t.Object({ snapshots: t.Array(SnapshotCommonSnapshotStatusSchema) }),
  snapshotGetRepository1Params: t.Object({
    repository: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  snapshotGetRepository1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotGetRepository1Response200: t.Record(t.String(), SnapshotCommonRepositorySchema),
  snapshotCreateRepository1Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotCreateRepository1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    verify: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotCreateRepository1Body: t.Object(
    {
      repository: t.Optional(SnapshotCommonRepositorySchema),
      type: t.String(),
      settings: SnapshotCommonRepositorySettingsSchema,
    },
    { description: 'The repository definition.' },
  ),
  snapshotCreateRepository0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotCreateRepository0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    verify: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotCreateRepository0Body: t.Object(
    {
      repository: t.Optional(SnapshotCommonRepositorySchema),
      type: t.String(),
      settings: SnapshotCommonRepositorySettingsSchema,
    },
    { description: 'The repository definition.' },
  ),
  snapshotDeleteRepository0Params: t.Object({
    repository: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  snapshotDeleteRepository0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotCleanupRepository0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotCleanupRepository0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotCleanupRepository0Response200: t.Object({
    results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  }),
  snapshotStatus1Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotStatus1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotStatus1Response200: t.Object({ snapshots: t.Array(SnapshotCommonSnapshotStatusSchema) }),
  snapshotVerifyRepository0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotVerifyRepository0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotVerifyRepository0Response200: t.Object({
    nodes: t.Record(t.String(), SnapshotVerifyRepositoryCompactNodeInfoSchema),
  }),
  snapshotGet0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  snapshotGet0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    verbose: t.Optional(t.Boolean()),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotGet0Response200: t.Object({ snapshots: t.Array(SnapshotCommonSnapshotInfoSchema) }),
  snapshotCreate1Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotCreate1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotCreate1Body: t.Object(
    {
      ignore_unavailable: t.Optional(
        t.Boolean({
          description:
            'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
        }),
      ),
      include_global_state: t.Optional(
        t.Boolean({
          description:
            'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
          default: true,
        }),
      ),
      indices: t.Optional(CommonIndicesSchema),
      feature_states: t.Optional(
        t.Array(t.String(), {
          description:
            'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
        }),
      ),
      metadata: t.Optional(CommonMetadataSchema),
      partial: t.Optional(
        t.Boolean({
          description:
            'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
          default: false,
        }),
      ),
    },
    { description: 'The snapshot definition.' },
  ),
  snapshotCreate1Response200: t.Object({
    accepted: t.Optional(
      t.Boolean({
        description:
          'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
      }),
    ),
    snapshot: t.Optional(SnapshotCommonSnapshotInfoSchema),
  }),
  snapshotCreate0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotCreate0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotCreate0Body: t.Object(
    {
      ignore_unavailable: t.Optional(
        t.Boolean({
          description:
            'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
        }),
      ),
      include_global_state: t.Optional(
        t.Boolean({
          description:
            'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
          default: true,
        }),
      ),
      indices: t.Optional(CommonIndicesSchema),
      feature_states: t.Optional(
        t.Array(t.String(), {
          description:
            'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
        }),
      ),
      metadata: t.Optional(CommonMetadataSchema),
      partial: t.Optional(
        t.Boolean({
          description:
            'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
          default: false,
        }),
      ),
    },
    { description: 'The snapshot definition.' },
  ),
  snapshotCreate0Response200: t.Object({
    accepted: t.Optional(
      t.Boolean({
        description:
          'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
      }),
    ),
    snapshot: t.Optional(SnapshotCommonSnapshotInfoSchema),
  }),
  snapshotDelete0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotDelete0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotClone0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.String({ description: 'The name of a resource or configuration element.' }),
    target_snapshot: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotClone0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotClone0Body: t.Object(
    { indices: t.String() },
    { description: 'The snapshot clone definition.' },
  ),
  snapshotRestore0Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  snapshotRestore0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotRestore0Body: t.Object(
    {
      ignore_index_settings: t.Optional(
        t.Array(t.String(), {
          description:
            'A comma-delimited list of index settings to ignore when restoring indexes from a snapshot.',
        }),
      ),
      ignore_unavailable: t.Optional(
        t.Boolean({
          description:
            'How to handle data streams or indexes that are missing or closed. \nWhen `false`, the request returns an error for any data stream or index that is missing or closed. \nWhen `true`, the request ignores data streams and indexes in indexes that are missing or closed. ',
          default: false,
        }),
      ),
      include_aliases: t.Optional(
        t.Boolean({
          description:
            'How to handle index aliases from the original snapshot. \nWhen `true`, index aliases from the original snapshot are restored. \nWhen `false`, aliases along with associated indexes are not restored. ',
          default: true,
        }),
      ),
      include_global_state: t.Optional(
        t.Boolean({
          description:
            'Whether to restore the current cluster state. When `false`, the cluster state is not restored. \nWhen `true`, the current cluster state is restored. ',
          default: false,
        }),
      ),
      index_settings: t.Optional(IndicesCommonIndexSettingsSchema),
      indices: t.Optional(CommonIndicesSchema),
      partial: t.Optional(
        t.Boolean({
          description:
            'How the restore operation will behave if indexes in the snapshot do not have all primary shards available.\nWhen `false`, the entire restore operation fails if any indexes in the snapshot do not have all primary shards available.\nWhen `true`, allows the restoration of a partial snapshot of indexes with unavailable shards. Only shards that were successfully included in the snapshot are restored. \nAll missing shards are recreated as empty. By default, the entire restore operation fails if one or more indexes included in the snapshot do not have all primary shards available. To change this behavior, set `partial` to `true`.',
          default: false,
        }),
      ),
      rename_pattern: t.Optional(
        t.String({
          description:
            'The pattern to apply to the restored data streams and indexes. Data streams and indexes matching the rename pattern will be renamed according to the `rename_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nThe request fails if two or more data streams or indexes are renamed into the same name.\nIf you rename a restored data stream, its backing indexes are also renamed. For example, if you rename the logs data stream to `recovered-logs`, the backing index `.ds-logs-1` is renamed to `.ds-recovered-logs-1`.\nIf you rename a restored stream, ensure an index template matches the new stream name. If there are no matching index template names, the stream cannot roll over and new backing indexes are not created.',
        }),
      ),
      rename_replacement: t.Optional(t.String({ description: 'The rename replacement string.' })),
      rename_alias_pattern: t.Optional(
        t.String({
          description:
            'The pattern to apply to the restored aliases. Aliases matching the rename pattern will be renamed according to the `rename_alias_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nIf two or more aliases are renamed into the same name, these aliases will be merged into one.',
        }),
      ),
      rename_alias_replacement: t.Optional(
        t.String({ description: 'The rename replacement string for aliases.' }),
      ),
      source_remote_store_repository: t.Optional(
        t.String({
          description:
            'The name of the remote store repository of the source index being restored. If not provided, the Snapshot Restore API will use the repository that was registered when the snapshot was created.',
        }),
      ),
      storage_type: t.Optional(
        t.String({
          description:
            "Where will be the authoritative store of the restored indexes' data.\nA value of `local` indicates that all snapshot metadata and index data will be downloaded to local storage.\nA value of `remote_snapshot` indicates that snapshot metadata will be downloaded to the cluster, but the remote repository will remain the authoritative store of the index data. Data will be downloaded and cached as necessary to service queries. At least one node in the cluster must be configured with the search role in order to restore a snapshot using the type `remote_snapshot`.",
          default: 'local',
        }),
      ),
    },
    { description: 'Determines which settings and indexes to restore when restoring a snapshot' },
  ),
  snapshotRestore0Response200: t.Object({
    accepted: t.Optional(
      t.Boolean({
        description:
          'Returns `true` if the restore was accepted. Present when the request had `wait_for_completion` set to `false`.',
      }),
    ),
    snapshot: t.Optional(SnapshotRestoreSnapshotRestoreSchema),
  }),
  snapshotStatus2Params: t.Object({
    repository: t.String({ description: 'The name of a resource or configuration element.' }),
    snapshot: t.Union(
      [
        t.String({ description: 'The name of a resource or configuration element.' }),
        t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
      ],
      {
        description:
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
      },
    ),
  }),
  snapshotStatus2Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  snapshotStatus2Response200: t.Object({ snapshots: t.Array(SnapshotCommonSnapshotStatusSchema) }),
} as const

export type SnapshotModel = {
  [k in keyof typeof SnapshotModel]: UnwrapSchema<(typeof SnapshotModel)[k]>
}
