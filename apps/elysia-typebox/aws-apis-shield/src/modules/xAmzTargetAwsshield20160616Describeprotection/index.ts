import { Elysia } from 'elysia'
import {
  ApplicationLayerAutomaticResponseConfigurationSchema,
  ApplicationLayerAutomaticResponseStatusSchema,
  BlockActionSchema,
  CountActionSchema,
  DescribeProtectionRequestSchema,
  DescribeProtectionResponseSchema,
  HealthCheckIdSchema,
  HealthCheckIdsSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ProtectionSchema,
  ProtectionIdSchema,
  ProtectionNameSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResponseActionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DescribeprotectionModel } from './model'

export const xAmzTargetAwsshield20160616Describeprotection = new Elysia()
  .model({
    ApplicationLayerAutomaticResponseConfiguration:
      ApplicationLayerAutomaticResponseConfigurationSchema,
    ApplicationLayerAutomaticResponseStatus: ApplicationLayerAutomaticResponseStatusSchema,
    BlockAction: BlockActionSchema,
    CountAction: CountActionSchema,
    DescribeProtectionRequest: DescribeProtectionRequestSchema,
    DescribeProtectionResponse: DescribeProtectionResponseSchema,
    HealthCheckId: HealthCheckIdSchema,
    HealthCheckIds: HealthCheckIdsSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Protection: ProtectionSchema,
    ProtectionId: ProtectionIdSchema,
    ProtectionName: ProtectionNameSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResponseAction: ResponseActionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DescribeProtection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DescribeprotectionModel.DescribeProtectionHeaders,
    body: 'DescribeProtectionRequest',
    response: {
      200: 'DescribeProtectionResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists the details of a <a>Protection</a> object.',
      operationId: 'DescribeProtection',
    },
  })
