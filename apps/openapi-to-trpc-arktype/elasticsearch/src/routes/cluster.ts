import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterHealthWaitForNodesSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStateClusterStateMetricsSchema,
  ClusterStatsStatsResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesExpandWildcardsSchema,
  TypesHealthStatusSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLevelSchema,
  TypesNamesSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesVersionNumberSchema,
  TypesWaitForActiveShardsSchema,
  TypesWaitForEventsSchema,
} from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getClusterAllocationExplain: t.procedure
    .input(
      type({
        'index?': TypesIndexNameSchema,
        'shard?': 'number',
        'primary?': 'boolean',
        'current_node?': TypesNodeIdSchema,
        'include_disk_info?': 'boolean',
        'include_yes_decisions?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        'allocate_explanation?': 'string',
        'allocation_delay?': TypesDurationSchema,
        'allocation_delay_in_millis?': TypesDurationValueUnitMillisSchema,
        'can_allocate?': ClusterAllocationExplainDecisionSchema,
        'can_move_to_other_node?': ClusterAllocationExplainDecisionSchema,
        'can_rebalance_cluster?': ClusterAllocationExplainDecisionSchema,
        'can_rebalance_cluster_decisions?': type(
          ClusterAllocationExplainAllocationDecisionSchema,
        ).array(),
        'can_rebalance_to_other_node?': ClusterAllocationExplainDecisionSchema,
        'can_remain_decisions?': type(ClusterAllocationExplainAllocationDecisionSchema).array(),
        'can_remain_on_current_node?': ClusterAllocationExplainDecisionSchema,
        'cluster_info?': ClusterAllocationExplainClusterInfoSchema,
        'configured_delay?': TypesDurationSchema,
        'configured_delay_in_millis?': TypesDurationValueUnitMillisSchema,
        'current_node?': ClusterAllocationExplainCurrentNodeSchema,
        current_state: 'string',
        index: TypesIndexNameSchema,
        'move_explanation?': 'string',
        'node_allocation_decisions?': type(
          ClusterAllocationExplainNodeAllocationExplanationSchema,
        ).array(),
        primary: 'boolean',
        'rebalance_explanation?': 'string',
        'remaining_delay?': TypesDurationSchema,
        'remaining_delay_in_millis?': TypesDurationValueUnitMillisSchema,
        shard: 'number',
        'unassigned_info?': ClusterAllocationExplainUnassignedInformationSchema,
        'note?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterAllocationExplain: t.procedure
    .input(
      type({
        'index?': TypesIndexNameSchema,
        'shard?': 'number',
        'primary?': 'boolean',
        'current_node?': TypesNodeIdSchema,
        'include_disk_info?': 'boolean',
        'include_yes_decisions?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        'allocate_explanation?': 'string',
        'allocation_delay?': TypesDurationSchema,
        'allocation_delay_in_millis?': TypesDurationValueUnitMillisSchema,
        'can_allocate?': ClusterAllocationExplainDecisionSchema,
        'can_move_to_other_node?': ClusterAllocationExplainDecisionSchema,
        'can_rebalance_cluster?': ClusterAllocationExplainDecisionSchema,
        'can_rebalance_cluster_decisions?': type(
          ClusterAllocationExplainAllocationDecisionSchema,
        ).array(),
        'can_rebalance_to_other_node?': ClusterAllocationExplainDecisionSchema,
        'can_remain_decisions?': type(ClusterAllocationExplainAllocationDecisionSchema).array(),
        'can_remain_on_current_node?': ClusterAllocationExplainDecisionSchema,
        'cluster_info?': ClusterAllocationExplainClusterInfoSchema,
        'configured_delay?': TypesDurationSchema,
        'configured_delay_in_millis?': TypesDurationValueUnitMillisSchema,
        'current_node?': ClusterAllocationExplainCurrentNodeSchema,
        current_state: 'string',
        index: TypesIndexNameSchema,
        'move_explanation?': 'string',
        'node_allocation_decisions?': type(
          ClusterAllocationExplainNodeAllocationExplanationSchema,
        ).array(),
        primary: 'boolean',
        'rebalance_explanation?': 'string',
        'remaining_delay?': TypesDurationSchema,
        'remaining_delay_in_millis?': TypesDurationValueUnitMillisSchema,
        shard: 'number',
        'unassigned_info?': ClusterAllocationExplainUnassignedInformationSchema,
        'note?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterVotingConfigExclusions: t.procedure
    .input(
      type({
        'node_names?': TypesNamesSchema,
        'node_ids?': TypesIdsSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterVotingConfigExclusions: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'wait_for_removal?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSettings: t.procedure
    .input(
      type({
        'flat_settings?': 'boolean',
        'include_defaults?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        persistent: type({ '[string]': type({}) }).describe(
          'The settings that persist after the cluster restarts.',
        ),
        transient: type({ '[string]': type({}) }).describe(
          'The settings that do not persist after the cluster restarts.',
        ),
        'defaults?': type({ '[string]': type({}) }).describe('The default setting values.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClusterSettings: t.procedure
    .input(
      type({
        'flat_settings?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'persistent?': type({ '[string]': type({}) }).describe(
          'The settings that persist after the cluster restarts.',
        ),
        'transient?': type({ '[string]': type({}) }).describe(
          'The settings that do not persist after the cluster restarts.',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        persistent: type({ '[string]': type({}) }),
        transient: type({ '[string]': type({}) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealth: t.procedure
    .input(
      type({
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'level?': TypesLevelSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'wait_for_events?': TypesWaitForEventsSchema,
        'wait_for_nodes?': ClusterHealthWaitForNodesSchema,
        'wait_for_no_initializing_shards?': 'boolean',
        'wait_for_no_relocating_shards?': 'boolean',
        'wait_for_status?': TypesHealthStatusSchema,
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterHealthIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'level?': TypesLevelSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'wait_for_events?': TypesWaitForEventsSchema,
        'wait_for_nodes?': ClusterHealthWaitForNodesSchema,
        'wait_for_no_initializing_shards?': 'boolean',
        'wait_for_no_relocating_shards?': 'boolean',
        'wait_for_status?': TypesHealthStatusSchema,
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterPendingTasks: t.procedure
    .input(type({ 'local?': 'boolean', 'master_timeout?': TypesDurationSchema }))
    .output(type({ tasks: type(ClusterPendingTasksPendingTaskSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterReroute: t.procedure
    .input(
      type({
        'dry_run?': 'boolean',
        'explain?': 'boolean',
        'metric?': 'string | string[]',
        'retry_failed?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'commands?': type(ClusterRerouteCommandSchema)
          .array()
          .describe('Defines the commands to perform.'),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        'explanations?': type(ClusterRerouteRerouteExplanationSchema).array(),
        'state?': type({}).describe(
          "There aren't any guarantees on the output/structure of the raw cluster state.\nHere you will find the internal representation of the cluster, which can\ndiffer from the external representation.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterState: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'wait_for_metadata_version?': TypesVersionNumberSchema,
        'wait_for_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetric: t.procedure
    .input(
      type({
        metric: ClusterStateClusterStateMetricsSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'wait_for_metadata_version?': TypesVersionNumberSchema,
        'wait_for_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStateMetricIndex: t.procedure
    .input(
      type({
        metric: ClusterStateClusterStateMetricsSchema,
        index: TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'wait_for_metadata_version?': TypesVersionNumberSchema,
        'wait_for_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStats: t.procedure
    .input(type({ 'include_remotes?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(ClusterStatsStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterStatsNodesNodeId: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        'include_remotes?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(ClusterStatsStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
