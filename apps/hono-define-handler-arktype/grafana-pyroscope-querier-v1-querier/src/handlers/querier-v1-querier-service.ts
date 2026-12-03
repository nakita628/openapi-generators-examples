import { Hono } from 'hono'
import {
  postQuerierV1QuerierServiceAnalyzeQueryHandler,
  postQuerierV1QuerierServiceDiffHandler,
  postQuerierV1QuerierServiceGetProfileStatsHandler,
  postQuerierV1QuerierServiceLabelNamesHandler,
  postQuerierV1QuerierServiceLabelValuesHandler,
  postQuerierV1QuerierServiceProfileTypesHandler,
  postQuerierV1QuerierServiceQueryAnomaliesHandler,
  postQuerierV1QuerierServiceSelectHeatmapHandler,
  postQuerierV1QuerierServiceSelectMergeProfileHandler,
  postQuerierV1QuerierServiceSelectMergeSpanProfileHandler,
  postQuerierV1QuerierServiceSelectMergeStacktracesHandler,
  postQuerierV1QuerierServiceSelectSeriesHandler,
  postQuerierV1QuerierServiceSeriesHandler,
} from '../routes'

export const querierV1QuerierServiceHandler = new Hono()
  .post(
    '/querier.v1.QuerierService/AnalyzeQuery',
    postQuerierV1QuerierServiceAnalyzeQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/Diff',
    postQuerierV1QuerierServiceDiffHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/GetProfileStats',
    postQuerierV1QuerierServiceGetProfileStatsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/LabelNames',
    postQuerierV1QuerierServiceLabelNamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/LabelValues',
    postQuerierV1QuerierServiceLabelValuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/ProfileTypes',
    postQuerierV1QuerierServiceProfileTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/QueryAnomalies',
    postQuerierV1QuerierServiceQueryAnomaliesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/SelectHeatmap',
    postQuerierV1QuerierServiceSelectHeatmapHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeProfile',
    postQuerierV1QuerierServiceSelectMergeProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeSpanProfile',
    postQuerierV1QuerierServiceSelectMergeSpanProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/SelectMergeStacktraces',
    postQuerierV1QuerierServiceSelectMergeStacktracesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/SelectSeries',
    postQuerierV1QuerierServiceSelectSeriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/querier.v1.QuerierService/Series',
    postQuerierV1QuerierServiceSeriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
