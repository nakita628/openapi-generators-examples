import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesIndexNameSchema,
  TypesNodeIdSchema,
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteRerouteExplanationSchema,
} from '../../components/schemas'

export const ClusterModel = {
  clusterAllocationExplainQuery: t.Object({
    index: t.Optional(t.String()),
    shard: t.Optional(t.Number()),
    primary: t.Optional(t.Boolean()),
    current_node: t.Optional(t.String()),
    include_disk_info: t.Optional(t.Boolean({ default: false })),
    include_yes_decisions: t.Optional(t.Boolean({ default: false })),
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
  clusterAllocationExplainBody: t.Object({
    index: t.Optional(TypesIndexNameSchema),
    shard: t.Optional(
      t.Number({
        description: 'An identifier for the shard that you would like an explanation for.',
      }),
    ),
    primary: t.Optional(
      t.Boolean({
        description:
          'If true, returns an explanation for the primary shard for the specified shard ID.',
      }),
    ),
    current_node: t.Optional(TypesNodeIdSchema),
  }),
  clusterAllocationExplainResponse200: t.Object({
    allocate_explanation: t.Optional(t.String()),
    allocation_delay: t.Optional(TypesDurationSchema),
    allocation_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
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
    configured_delay: t.Optional(TypesDurationSchema),
    configured_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    current_node: t.Optional(ClusterAllocationExplainCurrentNodeSchema),
    current_state: t.String(),
    index: TypesIndexNameSchema,
    move_explanation: t.Optional(t.String()),
    node_allocation_decisions: t.Optional(
      t.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
    ),
    primary: t.Boolean(),
    rebalance_explanation: t.Optional(t.String()),
    remaining_delay: t.Optional(TypesDurationSchema),
    remaining_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    shard: t.Number(),
    unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
    note: t.Optional(t.String()),
  }),
  clusterAllocationExplain1Query: t.Object({
    index: t.Optional(t.String()),
    shard: t.Optional(t.Number()),
    primary: t.Optional(t.Boolean()),
    current_node: t.Optional(t.String()),
    include_disk_info: t.Optional(t.Boolean({ default: false })),
    include_yes_decisions: t.Optional(t.Boolean({ default: false })),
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
  clusterAllocationExplain1Body: t.Object({
    index: t.Optional(TypesIndexNameSchema),
    shard: t.Optional(
      t.Number({
        description: 'An identifier for the shard that you would like an explanation for.',
      }),
    ),
    primary: t.Optional(
      t.Boolean({
        description:
          'If true, returns an explanation for the primary shard for the specified shard ID.',
      }),
    ),
    current_node: t.Optional(TypesNodeIdSchema),
  }),
  clusterAllocationExplain1Response200: t.Object({
    allocate_explanation: t.Optional(t.String()),
    allocation_delay: t.Optional(TypesDurationSchema),
    allocation_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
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
    configured_delay: t.Optional(TypesDurationSchema),
    configured_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    current_node: t.Optional(ClusterAllocationExplainCurrentNodeSchema),
    current_state: t.String(),
    index: TypesIndexNameSchema,
    move_explanation: t.Optional(t.String()),
    node_allocation_decisions: t.Optional(
      t.Array(ClusterAllocationExplainNodeAllocationExplanationSchema),
    ),
    primary: t.Boolean(),
    rebalance_explanation: t.Optional(t.String()),
    remaining_delay: t.Optional(TypesDurationSchema),
    remaining_delay_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    shard: t.Number(),
    unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
    note: t.Optional(t.String()),
  }),
  clusterPostVotingConfigExclusionsQuery: t.Object({
    node_names: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    node_ids: t.Optional(t.Union([t.String(), t.Array(t.String())])),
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
  clusterDeleteVotingConfigExclusionsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_removal: t.Optional(t.Boolean({ default: true })),
  }),
  clusterGetSettingsQuery: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
    include_defaults: t.Optional(t.Boolean({ default: false })),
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
  clusterGetSettingsResponse200: t.Object({
    persistent: t.Record(t.String(), t.Object({}), {
      description: 'The settings that persist after the cluster restarts.',
    }),
    transient: t.Record(t.String(), t.Object({}), {
      description: 'The settings that do not persist after the cluster restarts.',
    }),
    defaults: t.Optional(
      t.Record(t.String(), t.Object({}), { description: 'The default setting values.' }),
    ),
  }),
  clusterPutSettingsQuery: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  clusterPutSettingsBody: t.Object({
    persistent: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'The settings that persist after the cluster restarts.',
      }),
    ),
    transient: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'The settings that do not persist after the cluster restarts.',
      }),
    ),
  }),
  clusterPutSettingsResponse200: t.Object({
    acknowledged: t.Boolean(),
    persistent: t.Record(t.String(), t.Object({})),
    transient: t.Record(t.String(), t.Object({})),
  }),
  clusterHealthQuery: t.Object({
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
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
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    wait_for_events: t.Optional(
      t.UnionEnum(['immediate', 'urgent', 'high', 'normal', 'low', 'languid'], {
        default: undefined,
      }),
    ),
    wait_for_nodes: t.Optional(t.Union([t.String(), t.Number()])),
    wait_for_no_initializing_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_no_relocating_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_status: t.Optional(
      t.UnionEnum(['green', 'GREEN', 'yellow', 'YELLOW', 'red', 'RED', 'unknown', 'unavailable'], {
        default: undefined,
      }),
    ),
  }),
  clusterHealth1Params: t.Object({ index: t.Union([t.String(), t.Array(t.String())]) }),
  clusterHealth1Query: t.Object({
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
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
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    wait_for_events: t.Optional(
      t.UnionEnum(['immediate', 'urgent', 'high', 'normal', 'low', 'languid'], {
        default: undefined,
      }),
    ),
    wait_for_nodes: t.Optional(t.Union([t.String(), t.Number()])),
    wait_for_no_initializing_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_no_relocating_shards: t.Optional(t.Boolean({ default: false })),
    wait_for_status: t.Optional(
      t.UnionEnum(['green', 'GREEN', 'yellow', 'YELLOW', 'red', 'RED', 'unknown', 'unavailable'], {
        default: undefined,
      }),
    ),
  }),
  clusterPendingTasksQuery: t.Object({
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
  clusterPendingTasksResponse200: t.Object({
    tasks: t.Array(ClusterPendingTasksPendingTaskSchema),
  }),
  clusterRerouteQuery: t.Object({
    dry_run: t.Optional(t.Boolean({ default: false })),
    explain: t.Optional(t.Boolean({ default: false })),
    metric: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    retry_failed: t.Optional(t.Boolean({ default: false })),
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
  clusterRerouteBody: t.Object({
    commands: t.Optional(
      t.Array(ClusterRerouteCommandSchema, { description: 'Defines the commands to perform.' }),
    ),
  }),
  clusterRerouteResponse200: t.Object({
    acknowledged: t.Boolean(),
    explanations: t.Optional(t.Array(ClusterRerouteRerouteExplanationSchema)),
    state: t.Optional(
      t.Object(
        {},
        {
          description:
            "There aren't any guarantees on the output/structure of the raw cluster state.\nHere you will find the internal representation of the cluster, which can\ndiffer from the external representation.",
        },
      ),
    ),
  }),
  clusterStateQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    wait_for_metadata_version: t.Optional(t.Number()),
    wait_for_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  clusterStateResponse200: t.Object({}),
  clusterState1Params: t.Object({
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          'version',
          'master_node',
          'blocks',
          'nodes',
          'metadata',
          'routing_table',
          'routing_nodes',
          'customs',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            'version',
            'master_node',
            'blocks',
            'nodes',
            'metadata',
            'routing_table',
            'routing_nodes',
            'customs',
          ],
          { default: undefined },
        ),
      ),
    ]),
  }),
  clusterState1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    wait_for_metadata_version: t.Optional(t.Number()),
    wait_for_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  clusterState1Response200: t.Object({}),
  clusterState2Params: t.Object({
    metric: t.Union([
      t.UnionEnum(
        [
          '_all',
          'version',
          'master_node',
          'blocks',
          'nodes',
          'metadata',
          'routing_table',
          'routing_nodes',
          'customs',
        ],
        { default: undefined },
      ),
      t.Array(
        t.UnionEnum(
          [
            '_all',
            'version',
            'master_node',
            'blocks',
            'nodes',
            'metadata',
            'routing_table',
            'routing_nodes',
            'customs',
          ],
          { default: undefined },
        ),
      ),
    ]),
    index: t.Union([t.String(), t.Array(t.String())]),
  }),
  clusterState2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
    wait_for_metadata_version: t.Optional(t.Number()),
    wait_for_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  clusterState2Response200: t.Object({}),
  clusterStatsQuery: t.Object({
    include_remotes: t.Optional(t.Boolean({ default: false })),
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
  clusterStats1Params: t.Object({ node_id: t.Union([t.String(), t.Array(t.String())]) }),
  clusterStats1Query: t.Object({
    include_remotes: t.Optional(t.Boolean({ default: false })),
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

export type ClusterModel = {
  [k in keyof typeof ClusterModel]: UnwrapSchema<(typeof ClusterModel)[k]>
}
