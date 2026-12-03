import { Elysia } from 'elysia'
import {
  BinSchema,
  CollectionPeriodSchema,
  DateSchema,
  HistoryKeySchema,
  HistoryRecordSchema,
  KeySchema,
  MetricSchema,
  MetricTimeseriesSchema,
  PercentilesSchema,
  QueryHistoryRequestSchema,
  QueryHistoryResponseSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  RecordSchema,
  TimeseriesBinSchema,
  TimeseriesPercentilesSchema,
  UrlNormalizationSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Bin: BinSchema,
    CollectionPeriod: CollectionPeriodSchema,
    Date: DateSchema,
    HistoryKey: HistoryKeySchema,
    HistoryRecord: HistoryRecordSchema,
    Key: KeySchema,
    Metric: MetricSchema,
    MetricTimeseries: MetricTimeseriesSchema,
    Percentiles: PercentilesSchema,
    QueryHistoryRequest: QueryHistoryRequestSchema,
    QueryHistoryResponse: QueryHistoryResponseSchema,
    QueryRequest: QueryRequestSchema,
    QueryResponse: QueryResponseSchema,
    Record: RecordSchema,
    TimeseriesBin: TimeseriesBinSchema,
    TimeseriesPercentiles: TimeseriesPercentilesSchema,
    UrlNormalization: UrlNormalizationSchema,
  })
  .post('/v1/records:queryHistoryRecord', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.chromeuxreportRecordsQueryHistoryRecordQuery,
    body: 'QueryHistoryRequest',
    response: { 200: 'QueryHistoryResponse' },
    detail: {
      tags: ['records'],
      description:
        'Queries the Chrome User Experience Report for a timeseries `history record` for a given site. Returns a `history record` that contains one or more `metric timeseries` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryHistoryRecord',
    },
  })
  .post('/v1/records:queryRecord', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.chromeuxreportRecordsQueryRecordQuery,
    body: 'QueryRequest',
    response: { 200: 'QueryResponse' },
    detail: {
      tags: ['records'],
      description:
        'Queries the Chrome User Experience for a single `record` for a given site. Returns a `record` that contains one or more `metrics` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryRecord',
    },
  })
