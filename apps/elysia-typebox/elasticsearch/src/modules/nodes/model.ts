import { t, type UnwrapSchema } from 'elysia'
import { TypesPasswordSchema } from '../../components/schemas'

export const NodesModel = {
  nodesClearRepositoriesMeteringArchiveParams: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
    max_archive_version: t.Number(),
  }),
  nodesGetRepositoriesMeteringInfoParams: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  nodesHotThreadsQuery: t.Object({
    ignore_idle_threads: t.Optional(t.Boolean({ default: true })),
    interval: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    snapshots: t.Optional(t.Number({ default: 10 })),
    threads: t.Optional(t.Number({ default: 3 })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    type: t.Optional(t.UnionEnum(['cpu', 'wait', 'block', 'gpu', 'mem'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['total', 'cpu'], { default: undefined })),
  }),
  nodesHotThreadsResponse200: t.Object({}),
  nodesHotThreads1Params: t.Object({ node_id: t.Union([t.String(), t.Array(t.String())]) }),
  nodesHotThreads1Query: t.Object({
    ignore_idle_threads: t.Optional(t.Boolean({ default: true })),
    interval: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    snapshots: t.Optional(t.Number({ default: 10 })),
    threads: t.Optional(t.Number({ default: 3 })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    type: t.Optional(t.UnionEnum(['cpu', 'wait', 'block', 'gpu', 'mem'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['total', 'cpu'], { default: undefined })),
  }),
  nodesHotThreads1Response200: t.Object({}),
  nodesInfoQuery: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesInfo1Params: t.Object({ node_id: t.Union([t.String(), t.Array(t.String())]) }),
  nodesInfo1Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesInfo2Params: t.Object({
    node_id: t.Union([
      t.UnionEnum(
        [
          '_all',
          '_none',
          'settings',
          'os',
          'process',
          'jvm',
          'thread_pool',
          'transport',
          'http',
          'remote_cluster_server',
          'plugins',
          'ingest',
          'aggregations',
          'indices',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            '_none',
            'settings',
            'os',
            'process',
            'jvm',
            'thread_pool',
            'transport',
            'http',
            'remote_cluster_server',
            'plugins',
            'ingest',
            'aggregations',
            'indices',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  nodesInfo2Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesInfo3Params: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          '_none',
          'settings',
          'os',
          'process',
          'jvm',
          'thread_pool',
          'transport',
          'http',
          'remote_cluster_server',
          'plugins',
          'ingest',
          'aggregations',
          'indices',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            '_none',
            'settings',
            'os',
            'process',
            'jvm',
            'thread_pool',
            'transport',
            'http',
            'remote_cluster_server',
            'plugins',
            'ingest',
            'aggregations',
            'indices',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  nodesInfo3Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesReloadSecureSettingsQuery: t.Object({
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
  nodesReloadSecureSettingsBody: t.Object({
    secure_settings_password: t.Optional(TypesPasswordSchema),
  }),
  nodesReloadSecureSettings1Params: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  nodesReloadSecureSettings1Query: t.Object({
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
  nodesReloadSecureSettings1Body: t.Object({
    secure_settings_password: t.Optional(TypesPasswordSchema),
  }),
  nodesStatsQuery: t.Object({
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
    groups: t.Optional(t.Boolean()),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['node', 'indices', 'shards'], { default: undefined })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
  }),
  nodesStats1Params: t.Object({ node_id: t.Union([t.String(), t.Array(t.String())]) }),
  nodesStats1Query: t.Object({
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
    groups: t.Optional(t.Boolean()),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['node', 'indices', 'shards'], { default: undefined })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
  }),
  nodesStats2Params: t.Object({
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          '_none',
          'indices',
          'os',
          'process',
          'jvm',
          'thread_pool',
          'fs',
          'transport',
          'http',
          'breaker',
          'script',
          'discovery',
          'ingest',
          'adaptive_selection',
          'script_cache',
          'indexing_pressure',
          'repositories',
          'allocations',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            '_none',
            'indices',
            'os',
            'process',
            'jvm',
            'thread_pool',
            'fs',
            'transport',
            'http',
            'breaker',
            'script',
            'discovery',
            'ingest',
            'adaptive_selection',
            'script_cache',
            'indexing_pressure',
            'repositories',
            'allocations',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  nodesStats2Query: t.Object({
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
    groups: t.Optional(t.Boolean()),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['node', 'indices', 'shards'], { default: undefined })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
  }),
  nodesStats3Params: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          '_none',
          'indices',
          'os',
          'process',
          'jvm',
          'thread_pool',
          'fs',
          'transport',
          'http',
          'breaker',
          'script',
          'discovery',
          'ingest',
          'adaptive_selection',
          'script_cache',
          'indexing_pressure',
          'repositories',
          'allocations',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            '_none',
            'indices',
            'os',
            'process',
            'jvm',
            'thread_pool',
            'fs',
            'transport',
            'http',
            'breaker',
            'script',
            'discovery',
            'ingest',
            'adaptive_selection',
            'script_cache',
            'indexing_pressure',
            'repositories',
            'allocations',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  nodesStats3Query: t.Object({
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
    groups: t.Optional(t.Boolean()),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['node', 'indices', 'shards'], { default: undefined })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
  }),
  nodesStats4Params: t.Object({
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          '_none',
          'indices',
          'os',
          'process',
          'jvm',
          'thread_pool',
          'fs',
          'transport',
          'http',
          'breaker',
          'script',
          'discovery',
          'ingest',
          'adaptive_selection',
          'script_cache',
          'indexing_pressure',
          'repositories',
          'allocations',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            '_none',
            'indices',
            'os',
            'process',
            'jvm',
            'thread_pool',
            'fs',
            'transport',
            'http',
            'breaker',
            'script',
            'discovery',
            'ingest',
            'adaptive_selection',
            'script_cache',
            'indexing_pressure',
            'repositories',
            'allocations',
          ],
          { default: undefined },
        ),
      ),
    ]),
    index_metric: t.Union([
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
  nodesStats4Query: t.Object({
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
    groups: t.Optional(t.Boolean()),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['node', 'indices', 'shards'], { default: undefined })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
  }),
  nodesStats5Params: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          '_none',
          'indices',
          'os',
          'process',
          'jvm',
          'thread_pool',
          'fs',
          'transport',
          'http',
          'breaker',
          'script',
          'discovery',
          'ingest',
          'adaptive_selection',
          'script_cache',
          'indexing_pressure',
          'repositories',
          'allocations',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            '_none',
            'indices',
            'os',
            'process',
            'jvm',
            'thread_pool',
            'fs',
            'transport',
            'http',
            'breaker',
            'script',
            'discovery',
            'ingest',
            'adaptive_selection',
            'script_cache',
            'indexing_pressure',
            'repositories',
            'allocations',
          ],
          { default: undefined },
        ),
      ),
    ]),
    index_metric: t.Union([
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
  nodesStats5Query: t.Object({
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
    groups: t.Optional(t.Boolean()),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(t.UnionEnum(['node', 'indices', 'shards'], { default: undefined })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    include_unloaded_segments: t.Optional(t.Boolean({ default: false })),
  }),
  nodesUsageQuery: t.Object({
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
  nodesUsage1Params: t.Object({ node_id: t.Union([t.String(), t.Array(t.String())]) }),
  nodesUsage1Query: t.Object({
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
  nodesUsage2Params: t.Object({
    metric: t.Union([
      t.UnionEnum(['_all', 'rest_actions', 'aggregations'], { default: undefined }),
      t.Array(t.UnionEnum(['_all', 'rest_actions', 'aggregations'], { default: undefined })),
    ]),
  }),
  nodesUsage2Query: t.Object({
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
  nodesUsage3Params: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
    metric: t.Union([
      t.UnionEnum(['_all', 'rest_actions', 'aggregations'], { default: undefined }),
      t.Array(t.UnionEnum(['_all', 'rest_actions', 'aggregations'], { default: undefined })),
    ]),
  }),
  nodesUsage3Query: t.Object({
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
} as const

export type NodesModel = { [k in keyof typeof NodesModel]: UnwrapSchema<(typeof NodesModel)[k]> }
