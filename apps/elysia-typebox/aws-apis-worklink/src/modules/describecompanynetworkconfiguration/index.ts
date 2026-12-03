import { Elysia } from 'elysia'
import {
  DescribeCompanyNetworkConfigurationResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdsSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { DescribecompanynetworkconfigurationModel } from './model'

export const describecompanynetworkconfiguration = new Elysia()
  .model({
    DescribeCompanyNetworkConfigurationResponse: DescribeCompanyNetworkConfigurationResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    SubnetId: SubnetIdSchema,
    SubnetIds: SubnetIdsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    VpcId: VpcIdSchema,
  })
  .post('/describeCompanyNetworkConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribecompanynetworkconfigurationModel.DescribeCompanyNetworkConfigurationHeaders,
    body: DescribecompanynetworkconfigurationModel.DescribeCompanyNetworkConfigurationBody,
    response: {
      200: 'DescribeCompanyNetworkConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Describes the networking configuration to access the internal websites associated with the specified fleet.',
      operationId: 'DescribeCompanyNetworkConfiguration',
    },
  })
