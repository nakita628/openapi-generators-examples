import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  ConnectionNameSchema,
  ConnectionStatusSchema,
  ConnectionSummarySchema,
  ConnectionSummaryListSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListConnectionsRequestSchema,
  ListConnectionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProviderTypeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListconnectionsModel } from './model'

export const xAmzTargetApprunnerListconnections = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    ConnectionName: ConnectionNameSchema,
    ConnectionStatus: ConnectionStatusSchema,
    ConnectionSummary: ConnectionSummarySchema,
    ConnectionSummaryList: ConnectionSummaryListSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListConnectionsRequest: ListConnectionsRequestSchema,
    ListConnectionsResponse: ListConnectionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ProviderType: ProviderTypeSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.ListConnections', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetApprunnerListconnectionsModel.ListConnectionsQuery,
    headers: XAmzTargetApprunnerListconnectionsModel.ListConnectionsHeaders,
    body: 'ListConnectionsRequest',
    response: {
      200: 'ListConnectionsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of App Runner connections that are associated with your Amazon Web Services account.',
      operationId: 'ListConnections',
    },
  })
