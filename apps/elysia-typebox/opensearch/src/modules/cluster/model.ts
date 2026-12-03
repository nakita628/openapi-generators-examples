import { t, type UnwrapSchema } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonHealthStatusSchema,
  CommonIndexNameSchema,
  CommonNameSchema,
  CommonUnitMillisSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterDecommissionAwarenessDecommissionStatusSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStatsClusterIndicesSchema,
  ClusterStatsClusterNodesSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  NodesCommonNodesResponseBaseSchema,
} from '../../components/schemas'

export const ClusterModel = {
  clusterAllocationExplain0Query: t.Object({
    include_disk_info: t.Optional(t.Boolean({ default: false })),
    include_yes_decisions: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterAllocationExplain0Body: t.Object(
    {
      current_node: t.Optional(
        t.String({
          description:
            'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
        }),
      ),
      index: t.Optional(CommonIndexNameSchema),
      primary: t.Optional(
        t.Boolean({
          description:
            'When `true`, returns a routing explanation for the primary shard based on the node ID.',
        }),
      ),
      shard: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specifies the ID of the shard that you would like an explanation for.',
        }),
      ),
    },
    {
      description:
        'The index, shard, and primary flag for which to generate an explanation. Leave this empty to generate an explanation for the first unassigned shard.',
    },
  ),
  clusterAllocationExplain0Response200: t.Object({
    allocate_explanation: t.Optional(t.String()),
    allocation_delay: t.Optional(CommonDurationSchema),
    allocation_delay_in_millis: t.Optional(CommonUnitMillisSchema),
    can_allocate: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_move_to_other_node: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_rebalance_cluster: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_rebalance_cluster_decisions: t.Optional(
      t.Array(ClusterAllocationExplainAllocationDecisionSchema),
    ),
    can_rebalance_to_other_node: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_remain_decisions: t.Optional(t.Array(ClusterAllocationExplainAllocationDecisionSchema)),
    can_remain_on_current_node: t.Optional(ClusterAllocationExplainDecisionSchema),
    cluster_info: t.Optional(ClusterAllocationExplainClusterInfoSchema),
    configured_delay: t.Optional(CommonDurationSchema),
    configured_delay_in_millis: t.Optional(CommonUnitMillisSchema),
    current_node: t.Optional(ClusterAllocationExplainCurrentNodeSchema),
    current_state: t.String(),
    index: CommonIndexNameSchema,
    move_explanation: t.Optional(t.String()),
    node_allocation_decisions: t.Optional(
      t.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
    ),
    primary: t.Boolean(),
    rebalance_explanation: t.Optional(t.String()),
    remaining_delay: t.Optional(CommonDurationSchema),
    remaining_delay_in_millis: t.Optional(CommonUnitMillisSchema),
    shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
    note: t.Optional(t.String()),
  }),
  clusterAllocationExplain1Query: t.Object({
    include_disk_info: t.Optional(t.Boolean({ default: false })),
    include_yes_decisions: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterAllocationExplain1Body: t.Object(
    {
      current_node: t.Optional(
        t.String({
          description:
            'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
        }),
      ),
      index: t.Optional(CommonIndexNameSchema),
      primary: t.Optional(
        t.Boolean({
          description:
            'When `true`, returns a routing explanation for the primary shard based on the node ID.',
        }),
      ),
      shard: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Specifies the ID of the shard that you would like an explanation for.',
        }),
      ),
    },
    {
      description:
        'The index, shard, and primary flag for which to generate an explanation. Leave this empty to generate an explanation for the first unassigned shard.',
    },
  ),
  clusterAllocationExplain1Response200: t.Object({
    allocate_explanation: t.Optional(t.String()),
    allocation_delay: t.Optional(CommonDurationSchema),
    allocation_delay_in_millis: t.Optional(CommonUnitMillisSchema),
    can_allocate: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_move_to_other_node: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_rebalance_cluster: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_rebalance_cluster_decisions: t.Optional(
      t.Array(ClusterAllocationExplainAllocationDecisionSchema),
    ),
    can_rebalance_to_other_node: t.Optional(ClusterAllocationExplainDecisionSchema),
    can_remain_decisions: t.Optional(t.Array(ClusterAllocationExplainAllocationDecisionSchema)),
    can_remain_on_current_node: t.Optional(ClusterAllocationExplainDecisionSchema),
    cluster_info: t.Optional(ClusterAllocationExplainClusterInfoSchema),
    configured_delay: t.Optional(CommonDurationSchema),
    configured_delay_in_millis: t.Optional(CommonUnitMillisSchema),
    current_node: t.Optional(ClusterAllocationExplainCurrentNodeSchema),
    current_state: t.String(),
    index: CommonIndexNameSchema,
    move_explanation: t.Optional(t.String()),
    node_allocation_decisions: t.Optional(
      t.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
    ),
    primary: t.Boolean(),
    rebalance_explanation: t.Optional(t.String()),
    remaining_delay: t.Optional(CommonDurationSchema),
    remaining_delay_in_millis: t.Optional(CommonUnitMillisSchema),
    shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
    note: t.Optional(t.String()),
  }),
  clusterDeleteDecommissionAwareness0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterGetDecommissionAwareness0Params: t.Object({
    awareness_attribute_name: t.String({ description: 'The name of the awareness attribute.' }),
  }),
  clusterGetDecommissionAwareness0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterGetDecommissionAwareness0Response200: t.Record(
    t.String(),
    ClusterDecommissionAwarenessDecommissionStatusSchema,
  ),
  clusterPutDecommissionAwareness0Params: t.Object({
    awareness_attribute_name: t.String({ description: 'The name of the awareness attribute.' }),
    awareness_attribute_value: t.String({
      description:
        'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
    }),
  }),
  clusterPutDecommissionAwareness0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterHealth0Query: t.Object({
    awareness_attribute: t.Optional(
      t.String({
        description:
          'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
      }),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          default: 'open',
        },
      ),
    ),
    level: t.Optional(
      t.UnionEnum(['awareness_attributes', 'cluster', 'indices', 'shards'], {
        description: 'Controls the amount of detail included in the cluster health response.',
        default: 'cluster',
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
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union(
        [
          t.Union(
            [t.Integer({ maximum: 9007199254740991 }), t.String({ pattern: '^[+-]?\\d+$' })],
            { title: 'count', description: 'The number of active shards to wait for.' },
          ),
          t.Union(
            [t.Literal('all', { description: 'Wait for all shards to be active.' }), t.Null()],
            { title: 'option', description: 'Determines how many shards to wait for.' },
          ),
        ],
        {
          description:
            'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          default: 0,
        },
      ),
    ),
    wait_for_events: t.Optional(
      t.Union(
        [
          t.Literal('immediate', {
            description: 'Highest priority, processed as soon as possible.',
          }),
          t.Literal('urgent', {
            description: 'Very high priority, processed after immediate events.',
          }),
          t.Literal('high', { description: 'High priority, processed after urgent events.' }),
          t.Literal('normal', {
            description: 'Default priority, processed after high priority events.',
          }),
          t.Literal('low', { description: 'Low priority, processed after normal events.' }),
          t.Literal('languid', {
            description: 'Lowest priority, processed after all other events.',
          }),
        ],
        {
          description:
            'Waits until all currently queued events with the given priority are processed.',
        },
      ),
    ),
    wait_for_no_initializing_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_no_relocating_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_nodes: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
          t.String({ title: 'comparison' }),
        ],
        {
          description:
            'Waits until the specified number of nodes (`N`) is available. Accepts `>=N`, `<=N`, `>N`, and `<N`. You can also use `ge(N)`, `le(N)`, `gt(N)`, and `lt(N)` notation.',
        },
      ),
    ),
    wait_for_status: t.Optional(
      t.Union([
        t.UnionEnum(['green', 'GREEN'], {
          description: 'All shards are assigned.',
          default: undefined,
        }),
        t.UnionEnum(['yellow', 'YELLOW'], {
          description:
            'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
          default: undefined,
        }),
        t.UnionEnum(['red', 'RED'], {
          description:
            'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
          default: undefined,
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterHealth1Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  clusterHealth1Query: t.Object({
    awareness_attribute: t.Optional(
      t.String({
        description:
          'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
      }),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          default: 'open',
        },
      ),
    ),
    level: t.Optional(
      t.UnionEnum(['awareness_attributes', 'cluster', 'indices', 'shards'], {
        description: 'Controls the amount of detail included in the cluster health response.',
        default: 'cluster',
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
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union(
        [
          t.Union(
            [t.Integer({ maximum: 9007199254740991 }), t.String({ pattern: '^[+-]?\\d+$' })],
            { title: 'count', description: 'The number of active shards to wait for.' },
          ),
          t.Union(
            [t.Literal('all', { description: 'Wait for all shards to be active.' }), t.Null()],
            { title: 'option', description: 'Determines how many shards to wait for.' },
          ),
        ],
        {
          description:
            'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          default: 0,
        },
      ),
    ),
    wait_for_events: t.Optional(
      t.Union(
        [
          t.Literal('immediate', {
            description: 'Highest priority, processed as soon as possible.',
          }),
          t.Literal('urgent', {
            description: 'Very high priority, processed after immediate events.',
          }),
          t.Literal('high', { description: 'High priority, processed after urgent events.' }),
          t.Literal('normal', {
            description: 'Default priority, processed after high priority events.',
          }),
          t.Literal('low', { description: 'Low priority, processed after normal events.' }),
          t.Literal('languid', {
            description: 'Lowest priority, processed after all other events.',
          }),
        ],
        {
          description:
            'Waits until all currently queued events with the given priority are processed.',
        },
      ),
    ),
    wait_for_no_initializing_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_no_relocating_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_nodes: t.Optional(
      t.Union(
        [
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
          t.String({ title: 'comparison' }),
        ],
        {
          description:
            'Waits until the specified number of nodes (`N`) is available. Accepts `>=N`, `<=N`, `>N`, and `<N`. You can also use `ge(N)`, `le(N)`, `gt(N)`, and `lt(N)` notation.',
        },
      ),
    ),
    wait_for_status: t.Optional(
      t.Union([
        t.UnionEnum(['green', 'GREEN'], {
          description: 'All shards are assigned.',
          default: undefined,
        }),
        t.UnionEnum(['yellow', 'YELLOW'], {
          description:
            'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
          default: undefined,
        }),
        t.UnionEnum(['red', 'RED'], {
          description:
            'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
          default: undefined,
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesHotThreads2Params: t.Object({
    node_id: t.Array(t.String(), {
      description:
        "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
    }),
  }),
  nodesHotThreads2Query: t.Object({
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
  nodesHotThreads0Query: t.Object({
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
  clusterPendingTasks0Query: t.Object({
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
  clusterPendingTasks0Response200: t.Object({
    tasks: t.Array(ClusterPendingTasksPendingTaskSchema),
  }),
  clusterReroute0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    dry_run: t.Optional(t.Boolean()),
    explain: t.Optional(t.Boolean()),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    metric: t.Optional(
      t.Union([
        t.Union([
          t.Literal('_all', { description: 'Returns all available metrics.' }),
          t.Literal('blocks', { description: 'Returns information about cluster-level blocks.' }),
          t.Literal('cluster_manager_node', {
            description: 'Returns information about the current cluster manager node.',
          }),
          t.Literal('master_node', {
            description:
              'The alias for `cluster_manager_node`. Deprecated, but maintained for backwards compatibility.',
          }),
          t.Literal('metadata', { description: 'Returns the cluster state metadata.' }),
          t.Literal('nodes', { description: 'Returns information about nodes in the cluster.' }),
          t.Literal('routing_nodes', { description: 'Returns the node-level shard allocations.' }),
          t.Literal('routing_table', { description: 'Returns index-level shard allocations.' }),
          t.Literal('version', { description: 'Returns the cluster state version.' }),
        ]),
        t.Array(
          t.Union([
            t.Literal('_all', { description: 'Returns all available metrics.' }),
            t.Literal('blocks', { description: 'Returns information about cluster-level blocks.' }),
            t.Literal('cluster_manager_node', {
              description: 'Returns information about the current cluster manager node.',
            }),
            t.Literal('master_node', {
              description:
                'The alias for `cluster_manager_node`. Deprecated, but maintained for backwards compatibility.',
            }),
            t.Literal('metadata', { description: 'Returns the cluster state metadata.' }),
            t.Literal('nodes', { description: 'Returns information about nodes in the cluster.' }),
            t.Literal('routing_nodes', {
              description: 'Returns the node-level shard allocations.',
            }),
            t.Literal('routing_table', { description: 'Returns index-level shard allocations.' }),
            t.Literal('version', { description: 'Returns the cluster state version.' }),
          ]),
        ),
      ]),
    ),
    retry_failed: t.Optional(t.Boolean()),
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
  clusterReroute0Body: t.Object(
    {
      commands: t.Optional(
        t.Array(ClusterRerouteCommandSchema, {
          description:
            'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
        }),
      ),
    },
    { description: 'The definition of `commands` to perform (`move`, `cancel`, `allocate`)' },
  ),
  clusterReroute0Response200: t.Intersect([
    CommonAcknowledgedResponseBaseSchema,
    t.Object({
      explanations: t.Optional(t.Array(ClusterRerouteRerouteExplanationSchema)),
      state: t.Optional(t.Unknown()),
    }),
  ]),
  clusterGetWeightedRouting0Params: t.Object({
    attribute: t.String({ description: 'The name of the awareness attribute.' }),
  }),
  clusterGetWeightedRouting0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterGetWeightedRouting0Response200: t.Intersect([
    ClusterWeightedRoutingWeightsBaseSchema,
    t.Object({ discovered_cluster_manager: t.Optional(t.Boolean()) }),
  ]),
  clusterPutWeightedRouting0Params: t.Object({
    attribute: t.String({ description: 'The name of awareness attribute, usually `zone`.' }),
  }),
  clusterPutWeightedRouting0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterPutWeightedRouting0Body: t.Intersect([
    ClusterWeightedRoutingWeightsBaseSchema,
    t.Object({}),
  ]),
  clusterDeleteWeightedRouting0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterDeleteWeightedRouting0Body: t.Object({ _version: t.Optional(CommonVersionNumberSchema) }),
  clusterGetSettings0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    include_defaults: t.Optional(t.Boolean({ default: false })),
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
  clusterGetSettings0Response200: t.Object({
    persistent: t.Object({}),
    transient: t.Object({}),
    defaults: t.Optional(t.Object({})),
  }),
  clusterPutSettings0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  clusterPutSettings0Body: t.Object(
    {
      persistent: t.Optional(t.Record(t.String(), t.Unknown())),
      transient: t.Optional(t.Record(t.String(), t.Unknown())),
    },
    { description: 'The cluster settings to update.' },
  ),
  clusterPutSettings0Response200: t.Object({
    acknowledged: t.Boolean(),
    persistent: t.Record(t.String(), t.Unknown()),
    transient: t.Record(t.String(), t.Unknown()),
  }),
  clusterState0Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean()),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_metadata_version: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    wait_for_timeout: t.Optional(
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
  clusterState0Response200: t.Unknown(),
  clusterState1Params: t.Object({
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'blocks',
          'cluster_manager_node',
          'master_node',
          'metadata',
          'nodes',
          'routing_nodes',
          'routing_table',
          'version',
        ],
        { default: undefined },
      ),
    ),
  }),
  clusterState1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean()),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_metadata_version: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    wait_for_timeout: t.Optional(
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
  clusterState1Response200: t.Unknown(),
  clusterState2Params: t.Object({
    index: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'blocks',
          'cluster_manager_node',
          'master_node',
          'metadata',
          'nodes',
          'routing_nodes',
          'routing_table',
          'version',
        ],
        { default: undefined },
      ),
    ),
  }),
  clusterState2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        },
      ),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean()),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_metadata_version: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    wait_for_timeout: t.Optional(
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
  clusterState2Response200: t.Unknown(),
  clusterStats0Query: t.Object({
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
  clusterStats0Response200: t.Intersect([
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      cluster_uuid: CommonUuidSchema,
      indices: t.Optional(ClusterStatsClusterIndicesSchema),
      nodes: t.Optional(ClusterStatsClusterNodesSchema),
      status: CommonHealthStatusSchema,
      timestamp: CommonUnitMillisSchema,
    }),
  ]),
  clusterStats3Params: t.Object({
    index_metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'analysis',
          'completion',
          'docs',
          'fielddata',
          'mappings',
          'query_cache',
          'segments',
          'shards',
          'store',
        ],
        { default: undefined },
      ),
    ),
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'discovery_type',
          'fs',
          'indices',
          'ingest',
          'jvm',
          'network_types',
          'os',
          'packaging_types',
          'plugins',
          'process',
        ],
        { default: undefined },
      ),
    ),
    node_id: t.Union(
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
  clusterStats3Query: t.Object({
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
  clusterStats3Response200: t.Intersect([
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      cluster_uuid: CommonUuidSchema,
      indices: t.Optional(ClusterStatsClusterIndicesSchema),
      nodes: t.Optional(ClusterStatsClusterNodesSchema),
      status: CommonHealthStatusSchema,
      timestamp: CommonUnitMillisSchema,
    }),
  ]),
  clusterStats2Params: t.Object({
    metric: t.Array(
      t.UnionEnum(
        [
          '_all',
          'discovery_type',
          'fs',
          'indices',
          'ingest',
          'jvm',
          'network_types',
          'os',
          'packaging_types',
          'plugins',
          'process',
        ],
        { default: undefined },
      ),
    ),
    node_id: t.Union(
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
  clusterStats2Query: t.Object({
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
  clusterStats2Response200: t.Intersect([
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      cluster_uuid: CommonUuidSchema,
      indices: t.Optional(ClusterStatsClusterIndicesSchema),
      nodes: t.Optional(ClusterStatsClusterNodesSchema),
      status: CommonHealthStatusSchema,
      timestamp: CommonUnitMillisSchema,
    }),
  ]),
  clusterStats1Params: t.Object({
    node_id: t.Union(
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
  clusterStats1Query: t.Object({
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
  clusterStats1Response200: t.Intersect([
    NodesCommonNodesResponseBaseSchema,
    t.Object({
      cluster_name: CommonNameSchema,
      cluster_uuid: CommonUuidSchema,
      indices: t.Optional(ClusterStatsClusterIndicesSchema),
      nodes: t.Optional(ClusterStatsClusterNodesSchema),
      status: CommonHealthStatusSchema,
      timestamp: CommonUnitMillisSchema,
    }),
  ]),
  clusterPostVotingConfigExclusions0Query: t.Object({
    node_ids: t.Optional(
      t.Union([
        t.String({ description: 'A single document ID.' }),
        t.Array(t.String({ description: 'An array of document IDs.' })),
      ]),
    ),
    node_names: t.Optional(
      t.Union(
        [
          t.String({ description: 'The name of a resource or configuration element.' }),
          t.Array(t.String({ description: 'The name of a resource or configuration element.' })),
        ],
        {
          description:
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
        },
      ),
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
  clusterDeleteVotingConfigExclusions0Query: t.Object({
    wait_for_removal: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  nodesHotThreads0SupersededQuery: t.Object({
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
  nodesHotThreads2SupersededParams: t.Object({
    node_id: t.Array(t.String(), {
      description:
        "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
    }),
  }),
  nodesHotThreads2SupersededQuery: t.Object({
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

export type ClusterModel = {
  [k in keyof typeof ClusterModel]: UnwrapSchema<(typeof ClusterModel)[k]>
}
