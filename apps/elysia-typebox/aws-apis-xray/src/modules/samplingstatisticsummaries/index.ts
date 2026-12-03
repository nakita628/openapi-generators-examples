import { Elysia } from 'elysia'
import {
  GetSamplingStatisticSummariesResultSchema,
  IntegerSchema,
  InvalidRequestExceptionSchema,
  SamplingStatisticSummarySchema,
  SamplingStatisticSummaryListSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { SamplingstatisticsummariesModel } from './model'

export const samplingstatisticsummaries = new Elysia()
  .model({
    GetSamplingStatisticSummariesResult: GetSamplingStatisticSummariesResultSchema,
    Integer: IntegerSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    SamplingStatisticSummary: SamplingStatisticSummarySchema,
    SamplingStatisticSummaryList: SamplingStatisticSummaryListSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/SamplingStatisticSummaries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SamplingstatisticsummariesModel.GetSamplingStatisticSummariesQuery,
    headers: SamplingstatisticsummariesModel.GetSamplingStatisticSummariesHeaders,
    body: SamplingstatisticsummariesModel.GetSamplingStatisticSummariesBody,
    response: {
      200: 'GetSamplingStatisticSummariesResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about recent sampling results for all sampling rules.',
      operationId: 'GetSamplingStatisticSummaries',
    },
  })
