import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DoubleSchema,
  EdgeStatisticsSchema,
  ErrorStatisticsSchema,
  FaultStatisticsSchema,
  ForecastStatisticsSchema,
  GetTimeSeriesServiceStatisticsResultSchema,
  HistogramSchema,
  HistogramEntrySchema,
  IntegerSchema,
  InvalidRequestExceptionSchema,
  NullableDoubleSchema,
  NullableLongSchema,
  ServiceStatisticsSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimeSeriesServiceStatisticsSchema,
  TimeSeriesServiceStatisticsListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { TimeseriesservicestatisticsModel } from './model'

export const timeseriesservicestatistics = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Double: DoubleSchema,
    EdgeStatistics: EdgeStatisticsSchema,
    ErrorStatistics: ErrorStatisticsSchema,
    FaultStatistics: FaultStatisticsSchema,
    ForecastStatistics: ForecastStatisticsSchema,
    GetTimeSeriesServiceStatisticsResult: GetTimeSeriesServiceStatisticsResultSchema,
    Histogram: HistogramSchema,
    HistogramEntry: HistogramEntrySchema,
    Integer: IntegerSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableDouble: NullableDoubleSchema,
    NullableLong: NullableLongSchema,
    ServiceStatistics: ServiceStatisticsSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    TimeSeriesServiceStatistics: TimeSeriesServiceStatisticsSchema,
    TimeSeriesServiceStatisticsList: TimeSeriesServiceStatisticsListSchema,
    Timestamp: TimestampSchema,
  })
  .post('/TimeSeriesServiceStatistics', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TimeseriesservicestatisticsModel.GetTimeSeriesServiceStatisticsQuery,
    headers: TimeseriesservicestatisticsModel.GetTimeSeriesServiceStatisticsHeaders,
    body: TimeseriesservicestatisticsModel.GetTimeSeriesServiceStatisticsBody,
    response: {
      200: 'GetTimeSeriesServiceStatisticsResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Get an aggregation of service statistics defined by a specific time range.',
      operationId: 'GetTimeSeriesServiceStatistics',
    },
  })
