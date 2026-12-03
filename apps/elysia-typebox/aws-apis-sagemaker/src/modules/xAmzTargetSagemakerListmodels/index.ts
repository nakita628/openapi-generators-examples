import { Elysia } from 'elysia'
import {
  ListModelsInputSchema,
  ListModelsOutputSchema,
  MaxResultsSchema,
  ModelArnSchema,
  ModelNameSchema,
  ModelNameContainsSchema,
  ModelSortKeySchema,
  ModelSummarySchema,
  ModelSummaryListSchema,
  OrderKeySchema,
  PaginationTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelsModel } from './model'

export const xAmzTargetSagemakerListmodels = new Elysia()
  .model({
    ListModelsInput: ListModelsInputSchema,
    ListModelsOutput: ListModelsOutputSchema,
    MaxResults: MaxResultsSchema,
    ModelArn: ModelArnSchema,
    ModelName: ModelNameSchema,
    ModelNameContains: ModelNameContainsSchema,
    ModelSortKey: ModelSortKeySchema,
    ModelSummary: ModelSummarySchema,
    ModelSummaryList: ModelSummaryListSchema,
    OrderKey: OrderKeySchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelsModel.ListModelsQuery,
    headers: XAmzTargetSagemakerListmodelsModel.ListModelsHeaders,
    body: 'ListModelsInput',
    response: { 200: 'ListModelsOutput' },
    detail: {
      tags: [],
      description: 'Lists models created with the <code>CreateModel</code> API.',
      operationId: 'ListModels',
    },
  })
