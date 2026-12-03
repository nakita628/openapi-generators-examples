import { initTRPC, TRPCError } from '@trpc/server'
import {
  GoogleV1ProfileSchema,
  QuerierV1AnalyzeQueryRequestSchema,
  QuerierV1AnalyzeQueryResponseSchema,
  QuerierV1DiffRequestSchema,
  QuerierV1DiffResponseSchema,
  QuerierV1ProfileTypesRequestSchema,
  QuerierV1ProfileTypesResponseSchema,
  QuerierV1QueryAnomaliesRequestSchema,
  QuerierV1QueryAnomaliesResponseSchema,
  QuerierV1SelectHeatmapRequestSchema,
  QuerierV1SelectHeatmapResponseSchema,
  QuerierV1SelectMergeProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileResponseSchema,
  QuerierV1SelectMergeStacktracesRequestSchema,
  QuerierV1SelectMergeStacktracesResponseSchema,
  QuerierV1SelectSeriesRequestSchema,
  QuerierV1SelectSeriesResponseSchema,
  QuerierV1SeriesRequestSchema,
  QuerierV1SeriesResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const querierV1QuerierServiceRouter = t.router({
  postQuerierV1QuerierServiceAnalyzeQuery: t.procedure
    .input(QuerierV1AnalyzeQueryRequestSchema)
    .output(QuerierV1AnalyzeQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceDiff: t.procedure
    .input(QuerierV1DiffRequestSchema)
    .output(QuerierV1DiffResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceGetProfileStats: t.procedure
    .input(TypesV1GetProfileStatsRequestSchema)
    .output(TypesV1GetProfileStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceLabelNames: t.procedure
    .input(TypesV1LabelNamesRequestSchema)
    .output(TypesV1LabelNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceLabelValues: t.procedure
    .input(TypesV1LabelValuesRequestSchema)
    .output(TypesV1LabelValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceProfileTypes: t.procedure
    .input(QuerierV1ProfileTypesRequestSchema)
    .output(QuerierV1ProfileTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceQueryAnomalies: t.procedure
    .input(QuerierV1QueryAnomaliesRequestSchema)
    .output(QuerierV1QueryAnomaliesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectHeatmap: t.procedure
    .input(QuerierV1SelectHeatmapRequestSchema)
    .output(QuerierV1SelectHeatmapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectMergeProfile: t.procedure
    .input(QuerierV1SelectMergeProfileRequestSchema)
    .output(GoogleV1ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectMergeSpanProfile: t.procedure
    .input(QuerierV1SelectMergeSpanProfileRequestSchema)
    .output(QuerierV1SelectMergeSpanProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectMergeStacktraces: t.procedure
    .input(QuerierV1SelectMergeStacktracesRequestSchema)
    .output(QuerierV1SelectMergeStacktracesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSelectSeries: t.procedure
    .input(QuerierV1SelectSeriesRequestSchema)
    .output(QuerierV1SelectSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuerierV1QuerierServiceSeries: t.procedure
    .input(QuerierV1SeriesRequestSchema)
    .output(QuerierV1SeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
