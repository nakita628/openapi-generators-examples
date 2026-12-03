import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NodesClearRepositoriesMeteringArchiveResponseBaseSchema,
  NodesGetRepositoriesMeteringInfoResponseBaseSchema,
  NodesInfoNodesInfoMetricsSchema,
  NodesInfoResponseBaseSchema,
  NodesReloadSecureSettingsResponseBaseSchema,
  NodesStatsNodeStatsMetricsSchema,
  NodesStatsResponseBaseSchema,
  NodesUsageNodesUsageMetricsSchema,
  NodesUsageResponseBaseSchema,
  TypesCommonStatsFlagsSchema,
  TypesDurationSchema,
  TypesFieldsSchema,
  TypesNodeIdsSchema,
  TypesNodeStatsLevelSchema,
  TypesPasswordSchema,
  TypesThreadSortOrderSchema,
  TypesThreadTypeSchema,
} from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  deleteNodesNodeIdRepositoriesMeteringMaxArchiveVersion: t.procedure
    .input(type({ node_id: TypesNodeIdsSchema, max_archive_version: 'number' }))
    .output(NodesClearRepositoriesMeteringArchiveResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdRepositoriesMetering: t.procedure
    .input(type({ node_id: TypesNodeIdsSchema }))
    .output(NodesGetRepositoriesMeteringInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesHotThreads: t.procedure
    .input(
      type({
        'ignore_idle_threads?': 'boolean',
        'interval?': TypesDurationSchema,
        'snapshots?': 'number',
        'threads?': 'number',
        'timeout?': TypesDurationSchema,
        'type?': TypesThreadTypeSchema,
        'sort?': TypesThreadSortOrderSchema,
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdHotThreads: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        'ignore_idle_threads?': 'boolean',
        'interval?': TypesDurationSchema,
        'snapshots?': 'number',
        'threads?': 'number',
        'timeout?': TypesDurationSchema,
        'type?': TypesThreadTypeSchema,
        'sort?': TypesThreadSortOrderSchema,
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodes: t.procedure
    .input(type({ 'flat_settings?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        'flat_settings?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesMetric: t.procedure
    .input(
      type({
        metric: NodesInfoNodesInfoMetricsSchema,
        'flat_settings?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdMetric: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        metric: NodesInfoNodesInfoMetricsSchema,
        'flat_settings?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(NodesInfoResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesReloadSecureSettings: t.procedure
    .input(
      type({
        'timeout?': TypesDurationSchema,
        'secure_settings_password?': TypesPasswordSchema.describe(
          'The password for the Elasticsearch keystore.',
        ),
      }),
    )
    .output(NodesReloadSecureSettingsResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdReloadSecureSettings: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        'timeout?': TypesDurationSchema,
        'secure_settings_password?': TypesPasswordSchema.describe(
          'The password for the Elasticsearch keystore.',
        ),
      }),
    )
    .output(NodesReloadSecureSettingsResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStats: t.procedure
    .input(
      type({
        'completion_fields?': TypesFieldsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'groups?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': 'string[]',
        'include_unloaded_segments?': 'boolean',
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStats: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        'completion_fields?': TypesFieldsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'groups?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': 'string[]',
        'include_unloaded_segments?': 'boolean',
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetric: t.procedure
    .input(
      type({
        metric: NodesStatsNodeStatsMetricsSchema,
        'completion_fields?': TypesFieldsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'groups?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': 'string[]',
        'include_unloaded_segments?': 'boolean',
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetric: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        metric: NodesStatsNodeStatsMetricsSchema,
        'completion_fields?': TypesFieldsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'groups?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': 'string[]',
        'include_unloaded_segments?': 'boolean',
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatsMetricIndexMetric: t.procedure
    .input(
      type({
        metric: NodesStatsNodeStatsMetricsSchema,
        index_metric: TypesCommonStatsFlagsSchema,
        'completion_fields?': TypesFieldsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'groups?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': 'string[]',
        'include_unloaded_segments?': 'boolean',
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdStatsMetricIndexMetric: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        metric: NodesStatsNodeStatsMetricsSchema,
        index_metric: TypesCommonStatsFlagsSchema,
        'completion_fields?': TypesFieldsSchema,
        'fielddata_fields?': TypesFieldsSchema,
        'fields?': TypesFieldsSchema,
        'groups?': 'boolean',
        'include_segment_file_sizes?': 'boolean',
        'level?': TypesNodeStatsLevelSchema,
        'timeout?': TypesDurationSchema,
        'types?': 'string[]',
        'include_unloaded_segments?': 'boolean',
      }),
    )
    .output(NodesStatsResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsage: t.procedure
    .input(type({ 'timeout?': TypesDurationSchema }))
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsage: t.procedure
    .input(type({ node_id: TypesNodeIdsSchema, 'timeout?': TypesDurationSchema }))
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesUsageMetric: t.procedure
    .input(type({ metric: NodesUsageNodesUsageMetricsSchema, 'timeout?': TypesDurationSchema }))
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdUsageMetric: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        metric: NodesUsageNodesUsageMetricsSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(NodesUsageResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
