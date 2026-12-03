import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  DescribeVpcConnectorRequestSchema,
  DescribeVpcConnectorResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringListSchema,
  TimestampSchema,
  VpcConnectorSchema,
  VpcConnectorNameSchema,
  VpcConnectorStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDescribevpcconnectorModel } from './model'

export const xAmzTargetApprunnerDescribevpcconnector = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    DescribeVpcConnectorRequest: DescribeVpcConnectorRequestSchema,
    DescribeVpcConnectorResponse: DescribeVpcConnectorResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Timestamp: TimestampSchema,
    VpcConnector: VpcConnectorSchema,
    VpcConnectorName: VpcConnectorNameSchema,
    VpcConnectorStatus: VpcConnectorStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DescribeVpcConnector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerDescribevpcconnectorModel.DescribeVpcConnectorHeaders,
    body: 'DescribeVpcConnectorRequest',
    response: {
      200: 'DescribeVpcConnectorResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Return a description of an App Runner VPC connector resource.',
      operationId: 'DescribeVpcConnector',
    },
  })
