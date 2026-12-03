import { t, type UnwrapSchema } from 'elysia'
import {
  CommonNameSchema,
  CommonPasswordSchema,
  NodesCommonNodesResponseBaseSchema,
  NodesInfoNodeInfoSchema,
  NodesReloadSecureSettingsNodeReloadResultSchema,
  NodesStatsStatsSchema,
  NodesUsageNodeUsageSchema,
} from '../../components/schemas'

export const NodesModel = {
  nodesInfo0Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesInfo0Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesInfoNodeInfoSchema),
      }),
    ],
    { description: 'The response containing node information.' },
  ),
  nodesInfo1Params: t.Object({
    node_id_or_metric: t.Union([
      t.Union(
        [
          t.String({ description: 'The unique identifier of a node.' }),
          t.Array(t.String({ description: 'The unique identifier of a node.' })),
        ],
        {
          title: 'node_id',
          description:
            'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
        },
      ),
      t.Array(
        t.Union(
          [
            t.Literal('_all', { description: 'Returns all metrics.' }),
            t.Literal('aggregations', { description: 'Returns aggregation information.' }),
            t.Literal('http', { description: 'Returns HTTP connection information.' }),
            t.Literal('indices', { description: 'Returns indices stats and settings.' }),
            t.Literal('ingest', { description: 'Returns ingest pipeline information.' }),
            t.Literal('jvm', {
              description: 'Returns JVM stats, process information, and memory usage.',
            }),
            t.Literal('os', { description: 'Returns operating system information and stats.' }),
            t.Literal('plugins', { description: 'Returns installed plugins information.' }),
            t.Literal('process', { description: 'Returns process statistics.' }),
            t.Literal('search_pipelines', {
              description: 'Returns search pipeline configurations.',
            }),
            t.Literal('settings', { description: 'Returns node settings information.' }),
            t.Literal('thread_pool', { description: 'Returns thread pool information.' }),
            t.Literal('transport', { description: 'Returns transport layer information.' }),
          ],
          { description: 'The nodes metrics to retrieve.' },
        ),
        { title: 'metric' },
      ),
    ]),
  }),
  nodesInfo1Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesInfo1Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesInfoNodeInfoSchema),
      }),
    ],
    { description: 'The response containing node information.' },
  ),
  nodesInfo3Params: t.Object({
    metric: t.Array(
      t.Union(
        [
          t.Literal('_all', { description: 'Returns all metrics.' }),
          t.Literal('aggregations', { description: 'Returns aggregation information.' }),
          t.Literal('http', { description: 'Returns HTTP connection information.' }),
          t.Literal('indices', { description: 'Returns indices stats and settings.' }),
          t.Literal('ingest', { description: 'Returns ingest pipeline information.' }),
          t.Literal('jvm', {
            description: 'Returns JVM stats, process information, and memory usage.',
          }),
          t.Literal('os', { description: 'Returns operating system information and stats.' }),
          t.Literal('plugins', { description: 'Returns installed plugins information.' }),
          t.Literal('process', { description: 'Returns process statistics.' }),
          t.Literal('search_pipelines', { description: 'Returns search pipeline configurations.' }),
          t.Literal('settings', { description: 'Returns node settings information.' }),
          t.Literal('thread_pool', { description: 'Returns thread pool information.' }),
          t.Literal('transport', { description: 'Returns transport layer information.' }),
        ],
        { description: 'The nodes metrics to retrieve.' },
      ),
    ),
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesInfo3Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  nodesInfo3Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesInfoNodeInfoSchema),
      }),
    ],
    { description: 'The response containing node information.' },
  ),
  nodesHotThreads6Params: t.Object({
    node_id_or_metric: t.Array(t.String(), {
      description:
        "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
    }),
  }),
  nodesHotThreads6Query: t.Object({
    ignore_idle_threads: t.Optional(t.Boolean({ default: true })),
    interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    snapshots: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    threads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 3 }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    type: t.Optional(
      t.Union(
        [
          t.Literal('block', { description: 'Samples block I/O operations.' }),
          t.Literal('cpu', { description: 'Samples CPU utilization.' }),
          t.Literal('wait', { description: 'Samples process wait times.' }),
        ],
        { description: 'The type of resource to sample.' },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesReloadSecureSettings1Params: t.Object({
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesReloadSecureSettings1Query: t.Object({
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
  nodesReloadSecureSettings1Body: t.Object(
    { secure_settings_password: t.Optional(CommonPasswordSchema) },
    { description: 'An object containing the password for the OpenSearch keystore.' },
  ),
  nodesReloadSecureSettings1Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesReloadSecureSettingsNodeReloadResultSchema),
      }),
    ],
    { description: 'The response containing secure settings reload results.' },
  ),
  nodesStats3Params: t.Object({
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesStats3Query: t.Object({
    completion_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fielddata_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    groups: t.Optional(t.Array(t.String())),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(
      t.UnionEnum(['cluster', 'indices', 'shards'], {
        description: 'Specifies the level of detail of the returned information.',
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesStats3Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: t.Optional(CommonNameSchema),
        nodes: t.Record(t.String(), NodesStatsStatsSchema),
      }),
    ],
    { description: 'The response containing node statistics.' },
  ),
  nodesStats4Params: t.Object({
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'adaptive_selection',
          'admission_control',
          'breaker',
          'caches',
          'cluster_manager_throttling',
          'discovery',
          'file_cache',
          'fs',
          'http',
          'indexing_pressure',
          'indices',
          'ingest',
          'jvm',
          'os',
          'process',
          'repositories',
          'resource_usage_stats',
          'script',
          'script_cache',
          'search_backpressure',
          'search_pipeline',
          'segment_replication_backpressure',
          'shard_indexing_pressure',
          'task_cancellation',
          'thread_pool',
          'transport',
          'weighted_routing',
        ],
        { default: undefined },
      ),
    ),
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesStats4Query: t.Object({
    completion_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fielddata_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    groups: t.Optional(t.Array(t.String())),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(
      t.UnionEnum(['cluster', 'indices', 'shards'], {
        description: 'Specifies the level of detail of the returned information.',
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesStats4Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: t.Optional(CommonNameSchema),
        nodes: t.Record(t.String(), NodesStatsStatsSchema),
      }),
    ],
    { description: 'The response containing node statistics.' },
  ),
  nodesStats5Params: t.Object({
    index_metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'completion',
          'docs',
          'fielddata',
          'flush',
          'get',
          'indexing',
          'merge',
          'query_cache',
          'recovery',
          'refresh',
          'request_cache',
          'search',
          'segments',
          'store',
          'suggest',
          'translog',
          'warmer',
        ],
        { default: undefined },
      ),
    ),
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'adaptive_selection',
          'admission_control',
          'breaker',
          'caches',
          'cluster_manager_throttling',
          'discovery',
          'file_cache',
          'fs',
          'http',
          'indexing_pressure',
          'indices',
          'ingest',
          'jvm',
          'os',
          'process',
          'repositories',
          'resource_usage_stats',
          'script',
          'script_cache',
          'search_backpressure',
          'search_pipeline',
          'segment_replication_backpressure',
          'shard_indexing_pressure',
          'task_cancellation',
          'thread_pool',
          'transport',
          'weighted_routing',
        ],
        { default: undefined },
      ),
    ),
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesStats5Query: t.Object({
    completion_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fielddata_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    groups: t.Optional(t.Array(t.String())),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(
      t.UnionEnum(['cluster', 'indices', 'shards'], {
        description: 'Specifies the level of detail of the returned information.',
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesStats5Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: t.Optional(CommonNameSchema),
        nodes: t.Record(t.String(), NodesStatsStatsSchema),
      }),
    ],
    { description: 'The response containing node statistics.' },
  ),
  nodesUsage2Params: t.Object({
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesUsage2Query: t.Object({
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
  nodesUsage2Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesUsageNodeUsageSchema),
      }),
    ],
    { description: 'The response containing node usage information.' },
  ),
  nodesUsage3Params: t.Object({
    metric: t.Array(t.UnionEnum(['_all', 'aggregations', 'rest_actions'], { default: undefined })),
    node_id_or_metric: t.Union(
      [
        t.String({ description: 'The unique identifier of a node.' }),
        t.Array(t.String({ description: 'The unique identifier of a node.' })),
      ],
      {
        description:
          'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
      },
    ),
  }),
  nodesUsage3Query: t.Object({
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
  nodesUsage3Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesUsageNodeUsageSchema),
      }),
    ],
    { description: 'The response containing node usage information.' },
  ),
  nodesHotThreads4Query: t.Object({
    ignore_idle_threads: t.Optional(t.Boolean({ default: true })),
    interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    snapshots: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    threads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 3 }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    type: t.Optional(
      t.Union(
        [
          t.Literal('block', { description: 'Samples block I/O operations.' }),
          t.Literal('cpu', { description: 'Samples CPU utilization.' }),
          t.Literal('wait', { description: 'Samples process wait times.' }),
        ],
        { description: 'The type of resource to sample.' },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesReloadSecureSettings0Query: t.Object({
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
  nodesReloadSecureSettings0Body: t.Object(
    { secure_settings_password: t.Optional(CommonPasswordSchema) },
    { description: 'An object containing the password for the OpenSearch keystore.' },
  ),
  nodesReloadSecureSettings0Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesReloadSecureSettingsNodeReloadResultSchema),
      }),
    ],
    { description: 'The response containing secure settings reload results.' },
  ),
  nodesStats0Query: t.Object({
    completion_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fielddata_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    groups: t.Optional(t.Array(t.String())),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(
      t.UnionEnum(['cluster', 'indices', 'shards'], {
        description: 'Specifies the level of detail of the returned information.',
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesStats0Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: t.Optional(CommonNameSchema),
        nodes: t.Record(t.String(), NodesStatsStatsSchema),
      }),
    ],
    { description: 'The response containing node statistics.' },
  ),
  nodesStats1Params: t.Object({
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'adaptive_selection',
          'admission_control',
          'breaker',
          'caches',
          'cluster_manager_throttling',
          'discovery',
          'file_cache',
          'fs',
          'http',
          'indexing_pressure',
          'indices',
          'ingest',
          'jvm',
          'os',
          'process',
          'repositories',
          'resource_usage_stats',
          'script',
          'script_cache',
          'search_backpressure',
          'search_pipeline',
          'segment_replication_backpressure',
          'shard_indexing_pressure',
          'task_cancellation',
          'thread_pool',
          'transport',
          'weighted_routing',
        ],
        { default: undefined },
      ),
    ),
  }),
  nodesStats1Query: t.Object({
    completion_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fielddata_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    groups: t.Optional(t.Array(t.String())),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(
      t.UnionEnum(['cluster', 'indices', 'shards'], {
        description: 'Specifies the level of detail of the returned information.',
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesStats1Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: t.Optional(CommonNameSchema),
        nodes: t.Record(t.String(), NodesStatsStatsSchema),
      }),
    ],
    { description: 'The response containing node statistics.' },
  ),
  nodesStats2Params: t.Object({
    index_metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'completion',
          'docs',
          'fielddata',
          'flush',
          'get',
          'indexing',
          'merge',
          'query_cache',
          'recovery',
          'refresh',
          'request_cache',
          'search',
          'segments',
          'store',
          'suggest',
          'translog',
          'warmer',
        ],
        { default: undefined },
      ),
    ),
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'adaptive_selection',
          'admission_control',
          'breaker',
          'caches',
          'cluster_manager_throttling',
          'discovery',
          'file_cache',
          'fs',
          'http',
          'indexing_pressure',
          'indices',
          'ingest',
          'jvm',
          'os',
          'process',
          'repositories',
          'resource_usage_stats',
          'script',
          'script_cache',
          'search_backpressure',
          'search_pipeline',
          'segment_replication_backpressure',
          'shard_indexing_pressure',
          'task_cancellation',
          'thread_pool',
          'transport',
          'weighted_routing',
        ],
        { default: undefined },
      ),
    ),
  }),
  nodesStats2Query: t.Object({
    completion_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fielddata_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    groups: t.Optional(t.Array(t.String())),
    include_segment_file_sizes: t.Optional(t.Boolean({ default: false })),
    level: t.Optional(
      t.UnionEnum(['cluster', 'indices', 'shards'], {
        description: 'Specifies the level of detail of the returned information.',
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    types: t.Optional(t.Array(t.String())),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesStats2Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: t.Optional(CommonNameSchema),
        nodes: t.Record(t.String(), NodesStatsStatsSchema),
      }),
    ],
    { description: 'The response containing node statistics.' },
  ),
  nodesUsage0Query: t.Object({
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
  nodesUsage0Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesUsageNodeUsageSchema),
      }),
    ],
    { description: 'The response containing node usage information.' },
  ),
  nodesUsage1Params: t.Object({
    metric: t.Array(t.UnionEnum(['_all', 'aggregations', 'rest_actions'], { default: undefined })),
  }),
  nodesUsage1Query: t.Object({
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
  nodesUsage1Response200: t.Intersect(
    [
      NodesCommonNodesResponseBaseSchema,
      t.Object({
        cluster_name: CommonNameSchema,
        nodes: t.Record(t.String(), NodesUsageNodeUsageSchema),
      }),
    ],
    { description: 'The response containing node usage information.' },
  ),
  nodesHotThreads6SupersededParams: t.Object({
    node_id_or_metric: t.Array(t.String(), {
      description:
        "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
    }),
  }),
  nodesHotThreads6SupersededQuery: t.Object({
    ignore_idle_threads: t.Optional(t.Boolean({ default: true })),
    interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    snapshots: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    threads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 3 }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    type: t.Optional(
      t.Union(
        [
          t.Literal('block', { description: 'Samples block I/O operations.' }),
          t.Literal('cpu', { description: 'Samples CPU utilization.' }),
          t.Literal('wait', { description: 'Samples process wait times.' }),
        ],
        { description: 'The type of resource to sample.' },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesHotThreads4SupersededQuery: t.Object({
    ignore_idle_threads: t.Optional(t.Boolean({ default: true })),
    interval: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    snapshots: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    threads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 3 }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    type: t.Optional(
      t.Union(
        [
          t.Literal('block', { description: 'Samples block I/O operations.' }),
          t.Literal('cpu', { description: 'Samples CPU utilization.' }),
          t.Literal('wait', { description: 'Samples process wait times.' }),
        ],
        { description: 'The type of resource to sample.' },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type NodesModel = { [k in keyof typeof NodesModel]: UnwrapSchema<(typeof NodesModel)[k]> }
