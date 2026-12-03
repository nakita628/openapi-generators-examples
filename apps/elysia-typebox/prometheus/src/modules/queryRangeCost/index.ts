import { Elysia } from 'elysia'
import {
  CostEstimateSchema,
  ErrorSchema,
  QueryCostDataSchema,
  QueryCostOutputBodySchema,
} from '../../components/schemas'
import { QueryRangeCostModel } from './model'

export const queryRangeCost = new Elysia()
  .model({
    CostEstimate: CostEstimateSchema,
    Error: ErrorSchema,
    QueryCostData: QueryCostDataSchema,
    QueryCostOutputBody: QueryCostOutputBodySchema,
  })
  .get('/query_range_cost', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryRangeCostModel.queryRangeCostQuery,
    response: { 200: 'QueryCostOutputBody', default: 'Error' },
    detail: {
      tags: ['query'],
      summary: 'Estimate the cost of a range query',
      description:
        'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-range-cost',
    },
  })
  .post('/query_range_cost', ({ body }) => { throw new Error('Not implemented') }, {
    body: QueryRangeCostModel.queryRangeCostPostBody,
    response: { 200: 'QueryCostOutputBody', default: 'Error' },
    detail: {
      tags: ['query'],
      summary: 'Estimate the cost of a range query',
      description:
        'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-range-cost-post',
    },
  })
