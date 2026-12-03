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
  QueryOutputBodySchema,
  QueryStatsSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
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
    QueryOutputBody: QueryOutputBodySchema,
    QueryStats: QueryStatsSchema,
  })
  .get('/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryModel.queryQuery,
    response: { 200: 'QueryOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Evaluate an instant query', operationId: 'query' },
  })
  .post('/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: QueryModel.queryPostBody,
    response: { 200: 'QueryOutputBody', default: 'Error' },
    detail: { tags: ['query'], summary: 'Evaluate an instant query', operationId: 'query-post' },
  })
