import { Elysia } from 'elysia'
import {
  CostEstimateSchema,
  ErrorSchema,
  QueryCostDataSchema,
  QueryCostOutputBodySchema,
} from '../../components/schemas'
import { QueryCostModel } from './model'

export const queryCost = new Elysia()
  .model({
    CostEstimate: CostEstimateSchema,
    Error: ErrorSchema,
    QueryCostData: QueryCostDataSchema,
    QueryCostOutputBody: QueryCostOutputBodySchema,
  })
  .get('/query_cost', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryCostModel.queryCostQuery,
    response: { 200: 'QueryCostOutputBody', default: 'Error' },
    detail: {
      tags: ['query'],
      summary: 'Estimate the cost of an instant query',
      description:
        'Estimates the resource cost of an instant query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-cost',
    },
  })
  .post('/query_cost', ({ body }) => { throw new Error('Not implemented') }, {
    body: QueryCostModel.queryCostPostBody,
    response: { 200: 'QueryCostOutputBody', default: 'Error' },
    detail: {
      tags: ['query'],
      summary: 'Estimate the cost of an instant query',
      description:
        'Estimates the resource cost of an instant query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-cost-post',
    },
  })
