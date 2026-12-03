import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  AutoScalingConfigurationSchema,
  AutoScalingConfigurationNameSchema,
  AutoScalingConfigurationStatusSchema,
  BooleanSchema,
  DeleteAutoScalingConfigurationRequestSchema,
  DeleteAutoScalingConfigurationResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDeleteautoscalingconfigurationModel } from './model'

export const xAmzTargetApprunnerDeleteautoscalingconfiguration = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    AutoScalingConfiguration: AutoScalingConfigurationSchema,
    AutoScalingConfigurationName: AutoScalingConfigurationNameSchema,
    AutoScalingConfigurationStatus: AutoScalingConfigurationStatusSchema,
    Boolean: BooleanSchema,
    DeleteAutoScalingConfigurationRequest: DeleteAutoScalingConfigurationRequestSchema,
    DeleteAutoScalingConfigurationResponse: DeleteAutoScalingConfigurationResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerDeleteautoscalingconfigurationModel.DeleteAutoScalingConfigurationHeaders,
    body: 'DeleteAutoScalingConfigurationRequest',
    response: {
      200: 'DeleteAutoScalingConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Delete an App Runner automatic scaling configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
      operationId: 'DeleteAutoScalingConfiguration',
    },
  })
