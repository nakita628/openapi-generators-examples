import { Elysia } from 'elysia'
import {
  EndpointArnSchema,
  EndpointNameSchema,
  EndpointNameContainsSchema,
  EndpointSortKeySchema,
  EndpointStatusSchema,
  EndpointSummarySchema,
  EndpointSummaryListSchema,
  ListEndpointsInputSchema,
  ListEndpointsOutputSchema,
  MaxResultsSchema,
  OrderKeySchema,
  PaginationTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListendpointsModel } from './model'

export const xAmzTargetSagemakerListendpoints = new Elysia()
  .model({
    EndpointArn: EndpointArnSchema,
    EndpointName: EndpointNameSchema,
    EndpointNameContains: EndpointNameContainsSchema,
    EndpointSortKey: EndpointSortKeySchema,
    EndpointStatus: EndpointStatusSchema,
    EndpointSummary: EndpointSummarySchema,
    EndpointSummaryList: EndpointSummaryListSchema,
    ListEndpointsInput: ListEndpointsInputSchema,
    ListEndpointsOutput: ListEndpointsOutputSchema,
    MaxResults: MaxResultsSchema,
    OrderKey: OrderKeySchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListEndpoints', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListendpointsModel.ListEndpointsQuery,
    headers: XAmzTargetSagemakerListendpointsModel.ListEndpointsHeaders,
    body: 'ListEndpointsInput',
    response: { 200: 'ListEndpointsOutput' },
    detail: { tags: [], description: 'Lists endpoints.', operationId: 'ListEndpoints' },
  })
