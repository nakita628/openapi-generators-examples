import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CustomerAccountIdSchema,
  DescribeVpcIngressConnectionRequestSchema,
  DescribeVpcIngressConnectionResponseSchema,
  DomainNameSchema,
  IngressVpcConfigurationSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  VpcIngressConnectionSchema,
  VpcIngressConnectionNameSchema,
  VpcIngressConnectionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDescribevpcingressconnectionModel } from './model'

export const xAmzTargetApprunnerDescribevpcingressconnection = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CustomerAccountId: CustomerAccountIdSchema,
    DescribeVpcIngressConnectionRequest: DescribeVpcIngressConnectionRequestSchema,
    DescribeVpcIngressConnectionResponse: DescribeVpcIngressConnectionResponseSchema,
    DomainName: DomainNameSchema,
    IngressVpcConfiguration: IngressVpcConfigurationSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    VpcIngressConnection: VpcIngressConnectionSchema,
    VpcIngressConnectionName: VpcIngressConnectionNameSchema,
    VpcIngressConnectionStatus: VpcIngressConnectionStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerDescribevpcingressconnectionModel.DescribeVpcIngressConnectionHeaders,
    body: 'DescribeVpcIngressConnectionRequest',
    response: {
      200: 'DescribeVpcIngressConnectionResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Return a full description of an App Runner VPC Ingress Connection resource.',
      operationId: 'DescribeVpcIngressConnection',
    },
  })
