import { Elysia } from 'elysia'
import {
  EndpointConfigArnSchema,
  EndpointConfigNameSchema,
  EndpointConfigNameContainsSchema,
  EndpointConfigSortKeySchema,
  EndpointConfigSummarySchema,
  EndpointConfigSummaryListSchema,
  ListEndpointConfigsInputSchema,
  ListEndpointConfigsOutputSchema,
  MaxResultsSchema,
  OrderKeySchema,
  PaginationTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListendpointconfigsModel } from './model'

export const xAmzTargetSagemakerListendpointconfigs = new Elysia()
  .model({
    EndpointConfigArn: EndpointConfigArnSchema,
    EndpointConfigName: EndpointConfigNameSchema,
    EndpointConfigNameContains: EndpointConfigNameContainsSchema,
    EndpointConfigSortKey: EndpointConfigSortKeySchema,
    EndpointConfigSummary: EndpointConfigSummarySchema,
    EndpointConfigSummaryList: EndpointConfigSummaryListSchema,
    ListEndpointConfigsInput: ListEndpointConfigsInputSchema,
    ListEndpointConfigsOutput: ListEndpointConfigsOutputSchema,
    MaxResults: MaxResultsSchema,
    OrderKey: OrderKeySchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListEndpointConfigs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListendpointconfigsModel.ListEndpointConfigsQuery,
    headers: XAmzTargetSagemakerListendpointconfigsModel.ListEndpointConfigsHeaders,
    body: 'ListEndpointConfigsInput',
    response: { 200: 'ListEndpointConfigsOutput' },
    detail: {
      tags: [],
      description: 'Lists endpoint configurations.',
      operationId: 'ListEndpointConfigs',
    },
  })
