import { Elysia } from 'elysia'
import {
  CertificateSchema,
  DescribeDevicePolicyConfigurationResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DescribedevicepolicyconfigurationModel } from './model'

export const describedevicepolicyconfiguration = new Elysia()
  .model({
    Certificate: CertificateSchema,
    DescribeDevicePolicyConfigurationResponse: DescribeDevicePolicyConfigurationResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/describeDevicePolicyConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribedevicepolicyconfigurationModel.DescribeDevicePolicyConfigurationHeaders,
    body: DescribedevicepolicyconfigurationModel.DescribeDevicePolicyConfigurationBody,
    response: {
      200: 'DescribeDevicePolicyConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describes the device policy configuration for the specified fleet.',
      operationId: 'DescribeDevicePolicyConfiguration',
    },
  })
