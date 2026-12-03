import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListVpcIngressConnectionsFilterSchema,
  ListVpcIngressConnectionsRequestSchema,
  ListVpcIngressConnectionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  StringSchema,
  VpcIngressConnectionSummarySchema,
  VpcIngressConnectionSummaryListSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListvpcingressconnectionsModel } from './model'

export const xAmzTargetApprunnerListvpcingressconnections = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListVpcIngressConnectionsFilter: ListVpcIngressConnectionsFilterSchema,
    ListVpcIngressConnectionsRequest: ListVpcIngressConnectionsRequestSchema,
    ListVpcIngressConnectionsResponse: ListVpcIngressConnectionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
    VpcIngressConnectionSummary: VpcIngressConnectionSummarySchema,
    VpcIngressConnectionSummaryList: VpcIngressConnectionSummaryListSchema,
  })
  .post('/#X-Amz-Target=AppRunner.ListVpcIngressConnections', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetApprunnerListvpcingressconnectionsModel.ListVpcIngressConnectionsQuery,
    headers: XAmzTargetApprunnerListvpcingressconnectionsModel.ListVpcIngressConnectionsHeaders,
    body: 'ListVpcIngressConnectionsRequest',
    response: {
      200: 'ListVpcIngressConnectionsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Return a list of App Runner VPC Ingress Connections in your Amazon Web Services account.',
      operationId: 'ListVpcIngressConnections',
    },
  })
