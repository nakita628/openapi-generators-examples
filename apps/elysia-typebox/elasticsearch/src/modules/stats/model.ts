import { t, type UnwrapSchema } from 'elysia'
import {
  TypesShardStatisticsSchema,
  IndicesStatsIndicesStatsSchema,
} from '../../components/schemas'

export const StatsModel = {
  indicesStatsQuery: t.Object({
    completion_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fielddata_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    forbid_closed_indices: t.Optional(t.Boolean({ default: true })),
    groups: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_auto_calibration: t.Optional(t.Boolean({ default: false })),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
  }),
  indicesStatsResponse200: t.Object({
    indices: t.Optional(t.Record(t.String(), IndicesStatsIndicesStatsSchema)),
    _shards: TypesShardStatisticsSchema,
    _all: IndicesStatsIndicesStatsSchema,
  }),
  indicesStats1Params: t.Object({
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          'store',
          'indexing',
          'get',
          'search',
          'merge',
          'flush',
          'refresh',
          'query_cache',
          'fielddata',
          'docs',
          'warmer',
          'completion',
          'segments',
          'translog',
          'request_cache',
          'recovery',
          'bulk',
          'shard_stats',
          'mappings',
          'dense_vector',
          'sparse_vector',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            'store',
            'indexing',
            'get',
            'search',
            'merge',
            'flush',
            'refresh',
            'query_cache',
            'fielddata',
            'docs',
            'warmer',
            'completion',
            'segments',
            'translog',
            'request_cache',
            'recovery',
            'bulk',
            'shard_stats',
            'mappings',
            'dense_vector',
            'sparse_vector',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  indicesStats1Query: t.Object({
    completion_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fielddata_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    forbid_closed_indices: t.Optional(t.Boolean({ default: true })),
    groups: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_auto_calibration: t.Optional(t.Boolean({ default: false })),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
  }),
  indicesStats1Response200: t.Object({
    indices: t.Optional(t.Record(t.String(), IndicesStatsIndicesStatsSchema)),
    _shards: TypesShardStatisticsSchema,
    _all: IndicesStatsIndicesStatsSchema,
  }),
  indicesStats2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesStats2Query: t.Object({
    completion_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fielddata_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    forbid_closed_indices: t.Optional(t.Boolean({ default: true })),
    groups: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_auto_calibration: t.Optional(t.Boolean({ default: false })),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
  }),
  indicesStats2Response200: t.Object({
    indices: t.Optional(t.Record(t.String(), IndicesStatsIndicesStatsSchema)),
    _shards: TypesShardStatisticsSchema,
    _all: IndicesStatsIndicesStatsSchema,
  }),
  indicesStats3Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          'store',
          'indexing',
          'get',
          'search',
          'merge',
          'flush',
          'refresh',
          'query_cache',
          'fielddata',
          'docs',
          'warmer',
          'completion',
          'segments',
          'translog',
          'request_cache',
          'recovery',
          'bulk',
          'shard_stats',
          'mappings',
          'dense_vector',
          'sparse_vector',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            'store',
            'indexing',
            'get',
            'search',
            'merge',
            'flush',
            'refresh',
            'query_cache',
            'fielddata',
            'docs',
            'warmer',
            'completion',
            'segments',
            'translog',
            'request_cache',
            'recovery',
            'bulk',
            'shard_stats',
            'mappings',
            'dense_vector',
            'sparse_vector',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  indicesStats3Query: t.Object({
    completion_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fielddata_fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    forbid_closed_indices: t.Optional(t.Boolean({ default: true })),
    groups: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_auto_calibration: t.Optional(t.Boolean({ default: false })),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
  }),
  indicesStats3Response200: t.Object({
    indices: t.Optional(t.Record(t.String(), IndicesStatsIndicesStatsSchema)),
    _shards: TypesShardStatisticsSchema,
    _all: IndicesStatsIndicesStatsSchema,
  }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
