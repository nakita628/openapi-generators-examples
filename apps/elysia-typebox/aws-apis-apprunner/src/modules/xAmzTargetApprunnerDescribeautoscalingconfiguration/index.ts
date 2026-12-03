import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  AutoScalingConfigurationSchema,
  AutoScalingConfigurationNameSchema,
  AutoScalingConfigurationStatusSchema,
  BooleanSchema,
  DescribeAutoScalingConfigurationRequestSchema,
  DescribeAutoScalingConfigurationResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDescribeautoscalingconfigurationModel } from './model'

export const xAmzTargetApprunnerDescribeautoscalingconfiguration = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    AutoScalingConfiguration: AutoScalingConfigurationSchema,
    AutoScalingConfigurationName: AutoScalingConfigurationNameSchema,
    AutoScalingConfigurationStatus: AutoScalingConfigurationStatusSchema,
    Boolean: BooleanSchema,
    DescribeAutoScalingConfigurationRequest: DescribeAutoScalingConfigurationRequestSchema,
    DescribeAutoScalingConfigurationResponse: DescribeAutoScalingConfigurationResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerDescribeautoscalingconfigurationModel.DescribeAutoScalingConfigurationHeaders,
    body: 'DescribeAutoScalingConfigurationRequest',
    response: {
      200: 'DescribeAutoScalingConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Return a full description of an App Runner automatic scaling configuration resource.',
      operationId: 'DescribeAutoScalingConfiguration',
    },
  })
