import { Elysia } from 'elysia'
import {
  FilterConditionSchema,
  FilterValueSchema,
  FilterValuesSchema,
  InvalidInputSchema,
  ListOperationsRequestSchema,
  ListOperationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OperationFilterSchema,
  OperationFilterNameSchema,
  OperationFiltersSchema,
  OperationIdSchema,
  OperationStatusSchema,
  OperationSummarySchema,
  OperationSummaryListSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314ListoperationsModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Listoperations = new Elysia()
  .model({
    FilterCondition: FilterConditionSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    InvalidInput: InvalidInputSchema,
    ListOperationsRequest: ListOperationsRequestSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OperationFilter: OperationFilterSchema,
    OperationFilterName: OperationFilterNameSchema,
    OperationFilters: OperationFiltersSchema,
    OperationId: OperationIdSchema,
    OperationStatus: OperationStatusSchema,
    OperationSummary: OperationSummarySchema,
    OperationSummaryList: OperationSummaryListSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetRoute53autonamingV20170314ListoperationsModel.ListOperationsQuery,
      headers: XAmzTargetRoute53autonamingV20170314ListoperationsModel.ListOperationsHeaders,
      body: 'ListOperationsRequest',
      response: { 200: 'ListOperationsResponse', 480: 'InvalidInput' },
      detail: {
        tags: [],
        description: 'Lists operations that match the criteria that you specify.',
        operationId: 'ListOperations',
      },
    },
  )
