import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatCircuitBreakerCircuitBreakerRecordSchema,
  CatComponentTemplatesComponentTemplateSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema,
  CatMlDatafeedsDatafeedsRecordSchema,
  CatMlJobsJobsRecordSchema,
  CatMlTrainedModelsTrainedModelsRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  CatTransformsTransformsRecordSchema,
  CatTypesCatAliasesColumnsSchema,
  CatTypesCatAllocationColumnsSchema,
  CatTypesCatAnomalyDetectorColumnsSchema,
  CatTypesCatCircuitBreakerColumnsSchema,
  CatTypesCatComponentColumnsSchema,
  CatTypesCatCountColumnsSchema,
  CatTypesCatDatafeedColumnsSchema,
  CatTypesCatDfaColumnsSchema,
  CatTypesCatFieldDataColumnsSchema,
  CatTypesCatHealthColumnsSchema,
  CatTypesCatIndicesColumnsSchema,
  CatTypesCatMasterColumnsSchema,
  CatTypesCatNodeColumnsSchema,
  CatTypesCatNodeattrsColumnsSchema,
  CatTypesCatPendingTasksColumnsSchema,
  CatTypesCatPluginsColumnsSchema,
  CatTypesCatRecoveryColumnsSchema,
  CatTypesCatSegmentsColumnsSchema,
  CatTypesCatShardColumnsSchema,
  CatTypesCatSnapshotsColumnsSchema,
  CatTypesCatTasksColumnsSchema,
  CatTypesCatTemplatesColumnsSchema,
  CatTypesCatThreadPoolColumnsSchema,
  CatTypesCatTrainedModelsColumnsSchema,
  CatTypesCatTransformColumnsSchema,
  TypesBytesSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesHealthStatusSchema,
  TypesIdSchema,
  TypesIndicesSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeIdsSchema,
  TypesTimeUnitSchema,
} from '../components'

const t = initTRPC.create()

export const catRouter = t.router({
  getCatAliases: t.procedure
    .input(
      type({
        'h?': CatTypesCatAliasesColumnsSchema,
        's?': TypesNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatAliasesAliasesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAliasesName: t.procedure
    .input(
      type({
        name: TypesNamesSchema,
        'h?': CatTypesCatAliasesColumnsSchema,
        's?': TypesNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatAliasesAliasesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocation: t.procedure
    .input(
      type({
        'h?': CatTypesCatAllocationColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatAllocationAllocationRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatAllocationNodeId: t.procedure
    .input(
      type({
        node_id: TypesNodeIdsSchema,
        'h?': CatTypesCatAllocationColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatAllocationAllocationRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreaker: t.procedure
    .input(
      type({
        'h?': CatTypesCatCircuitBreakerColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatCircuitBreakerCircuitBreakerRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCircuitBreakerCircuitBreakerPatterns: t.procedure
    .input(
      type({
        circuit_breaker_patterns: 'string | string[]',
        'h?': CatTypesCatCircuitBreakerColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatCircuitBreakerCircuitBreakerRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplates: t.procedure
    .input(
      type({
        'h?': CatTypesCatComponentColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatComponentTemplatesComponentTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatComponentTemplatesName: t.procedure
    .input(
      type({
        name: 'string',
        'h?': CatTypesCatComponentColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatComponentTemplatesComponentTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCount: t.procedure
    .input(
      type({
        'h?': CatTypesCatCountColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
        body: type({}),
      }),
    )
    .output(type(CatCountCountRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCount: t.procedure
    .input(
      type({
        'h?': CatTypesCatCountColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
        body: type({}),
      }),
    )
    .output(type(CatCountCountRecordSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatCountIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'h?': CatTypesCatCountColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
        body: type({}),
      }),
    )
    .output(type(CatCountCountRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatCountIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'h?': CatTypesCatCountColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
        body: type({}),
      }),
    )
    .output(type(CatCountCountRecordSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddata: t.procedure
    .input(
      type({
        'fields?': TypesFieldsSchema,
        'h?': CatTypesCatFieldDataColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatFielddataFielddataRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatFielddataFields: t.procedure
    .input(
      type({
        fields: TypesFieldsSchema,
        'h?': CatTypesCatFieldDataColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatFielddataFielddataRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatHealth: t.procedure
    .input(
      type({
        'ts?': 'boolean',
        'h?': CatTypesCatHealthColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatHealthHealthRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCat: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatIndices: t.procedure
    .input(
      type({
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'health?': TypesHealthStatusSchema,
        'include_unloaded_segments?': 'boolean',
        'pri?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'h?': CatTypesCatIndicesColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatIndicesIndicesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatIndicesIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'health?': TypesHealthStatusSchema,
        'include_unloaded_segments?': 'boolean',
        'pri?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'h?': CatTypesCatIndicesColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatIndicesIndicesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMaster: t.procedure
    .input(
      type({
        'h?': CatTypesCatMasterColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMasterMasterRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalytics: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatDfaColumnsSchema,
        's?': CatTypesCatDfaColumnsSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDataFrameAnalyticsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatDfaColumnsSchema,
        's?': CatTypesCatDfaColumnsSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlDataFrameAnalyticsDataFrameAnalyticsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeeds: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatDatafeedColumnsSchema,
        's?': CatTypesCatDatafeedColumnsSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlDatafeedsDatafeedsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlDatafeedsDatafeedId: t.procedure
    .input(
      type({
        datafeed_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatDatafeedColumnsSchema,
        's?': CatTypesCatDatafeedColumnsSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlDatafeedsDatafeedsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectors: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatAnomalyDetectorColumnsSchema,
        's?': CatTypesCatAnomalyDetectorColumnsSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlJobsJobsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlAnomalyDetectorsJobId: t.procedure
    .input(
      type({
        job_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatAnomalyDetectorColumnsSchema,
        's?': CatTypesCatAnomalyDetectorColumnsSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlJobsJobsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModels: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatTrainedModelsColumnsSchema,
        's?': CatTypesCatTrainedModelsColumnsSchema,
        'from?': 'number',
        'size?': 'number',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlTrainedModelsTrainedModelsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatMlTrainedModelsModelId: t.procedure
    .input(
      type({
        model_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'h?': CatTypesCatTrainedModelsColumnsSchema,
        's?': CatTypesCatTrainedModelsColumnsSchema,
        'from?': 'number',
        'size?': 'number',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatMlTrainedModelsTrainedModelsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodeattrs: t.procedure
    .input(
      type({
        'h?': CatTypesCatNodeattrsColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatNodeattrsNodeAttributesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatNodes: t.procedure
    .input(
      type({
        'full_id?': 'boolean',
        'include_unloaded_segments?': 'boolean',
        'h?': CatTypesCatNodeColumnsSchema,
        's?': TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatNodesNodesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPendingTasks: t.procedure
    .input(
      type({
        'h?': CatTypesCatPendingTasksColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatPendingTasksPendingTasksRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatPlugins: t.procedure
    .input(
      type({
        'h?': CatTypesCatPluginsColumnsSchema,
        's?': TypesNamesSchema,
        'include_bootstrap?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatPluginsPluginsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecovery: t.procedure
    .input(
      type({
        'active_only?': 'boolean',
        'detailed?': 'boolean',
        'index?': TypesIndicesSchema,
        'h?': CatTypesCatRecoveryColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatRecoveryRecoveryRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRecoveryIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'active_only?': 'boolean',
        'detailed?': 'boolean',
        'h?': CatTypesCatRecoveryColumnsSchema,
        's?': TypesNamesSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatRecoveryRecoveryRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatRepositories: t.procedure
    .input(
      type({
        'h?': TypesNamesSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatRepositoriesRepositoriesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegments: t.procedure
    .input(
      type({
        'h?': CatTypesCatSegmentsColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'allow_no_indices?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'allow_closed?': 'boolean',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatSegmentsSegmentsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSegmentsIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'h?': CatTypesCatSegmentsColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'allow_no_indices?': 'boolean',
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'allow_closed?': 'boolean',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatSegmentsSegmentsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShards: t.procedure
    .input(
      type({
        'h?': CatTypesCatShardColumnsSchema,
        's?': TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatShardsShardsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatShardsIndex: t.procedure
    .input(
      type({
        index: TypesIndicesSchema,
        'h?': CatTypesCatShardColumnsSchema,
        's?': TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatShardsShardsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshots: t.procedure
    .input(
      type({
        'ignore_unavailable?': 'boolean',
        'h?': CatTypesCatSnapshotsColumnsSchema,
        's?': TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatSnapshotsSnapshotsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatSnapshotsRepository: t.procedure
    .input(
      type({
        repository: TypesNamesSchema,
        'ignore_unavailable?': 'boolean',
        'h?': CatTypesCatSnapshotsColumnsSchema,
        's?': TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatSnapshotsSnapshotsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTasks: t.procedure
    .input(
      type({
        'actions?': 'string[]',
        'detailed?': 'boolean',
        'nodes?': 'string[]',
        'parent_task_id?': 'string',
        'h?': CatTypesCatTasksColumnsSchema,
        's?': TypesNamesSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_completion?': 'boolean',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatTasksTasksRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplates: t.procedure
    .input(
      type({
        'h?': CatTypesCatTemplatesColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatTemplatesTemplatesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTemplatesName: t.procedure
    .input(
      type({
        name: TypesNameSchema,
        'h?': CatTypesCatTemplatesColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatTemplatesTemplatesRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPool: t.procedure
    .input(
      type({
        'h?': CatTypesCatThreadPoolColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatThreadPoolThreadPoolRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatThreadPoolThreadPoolPatterns: t.procedure
    .input(
      type({
        thread_pool_patterns: TypesNamesSchema,
        'h?': CatTypesCatThreadPoolColumnsSchema,
        's?': TypesNamesSchema,
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatThreadPoolThreadPoolRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransforms: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'h?': CatTypesCatTransformColumnsSchema,
        's?': CatTypesCatTransformColumnsSchema,
        'size?': 'number',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatTransformsTransformsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatTransformsTransformId: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'h?': CatTypesCatTransformColumnsSchema,
        's?': CatTypesCatTransformColumnsSchema,
        'size?': 'number',
        'format?': 'string',
        'help?': 'boolean',
        'v?': 'boolean',
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    )
    .output(type(CatTransformsTransformsRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
