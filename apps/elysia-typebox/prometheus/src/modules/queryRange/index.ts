import { Elysia } from 'elysia'
import {
  ActualCostSchema,
  CostEstimateSchema,
  ErrorSchema,
  FloatSampleSchema,
  FloatSeriesSchema,
  HistogramSampleSchema,
  HistogramSeriesSchema,
  HistogramValueSchema,
  LabelsSchema,
  QueryCostComparisonSchema,
  QueryDataSchema,
  QueryRangeOutputBodySchema,
  QueryStatsSchema,
} from '../../components/schemas'
import { QueryRangeModel } from './model'

export const queryRange = new Elysia()
  .model({
    ActualCost: ActualCostSchema,
    CostEstimate: CostEstimateSchema,
    Error: ErrorSchema,
    FloatSample: FloatSampleSchema,
    FloatSeries: FloatSeriesSchema,
    HistogramSample: HistogramSampleSchema,
    HistogramSeries: HistogramSeriesSchema,
    HistogramValue: HistogramValueSchema,
    Labels: LabelsSchema,
    QueryCostComparison: QueryCostComparisonSchema,
    QueryData: QueryDataSchema,
    QueryRangeOutputBody: QueryRangeOutputBodySchema,
    QueryStats: QueryStatsSchema,
  })
  .get('/query_range', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryRangeModel.queryRangeQuery,
    response: { 200: 'QueryRangeOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Evaluate a range query', operationId: 'query-range' },
  })
  .post('/query_range', ({ body }) => { throw new Error('Not implemented') }, {
    body: QueryRangeModel.queryRangePostBody,
    response: { 200: 'QueryRangeOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Evaluate a range query', operationId: 'query-range-post' },
  })
