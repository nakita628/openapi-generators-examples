import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListVpcConnectorsRequestSchema,
  ListVpcConnectorsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
  VpcConnectorSchema,
  VpcConnectorNameSchema,
  VpcConnectorStatusSchema,
  VpcConnectorsSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListvpcconnectorsModel } from './model'

export const xAmzTargetApprunnerListvpcconnectors = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListVpcConnectorsRequest: ListVpcConnectorsRequestSchema,
    ListVpcConnectorsResponse: ListVpcConnectorsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
    VpcConnector: VpcConnectorSchema,
    VpcConnectorName: VpcConnectorNameSchema,
    VpcConnectorStatus: VpcConnectorStatusSchema,
    VpcConnectors: VpcConnectorsSchema,
  })
  .post('/#X-Amz-Target=AppRunner.ListVpcConnectors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetApprunnerListvpcconnectorsModel.ListVpcConnectorsQuery,
    headers: XAmzTargetApprunnerListvpcconnectorsModel.ListVpcConnectorsHeaders,
    body: 'ListVpcConnectorsRequest',
    response: {
      200: 'ListVpcConnectorsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of App Runner VPC connectors in your Amazon Web Services account.',
      operationId: 'ListVpcConnectors',
    },
  })
