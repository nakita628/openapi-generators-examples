import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InferenceSchedulerArnSchema,
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerNameSchema,
  InferenceSchedulerStatusSchema,
  InternalServerExceptionSchema,
  ModelArnSchema,
  ModelNameSchema,
  ResourceNotFoundExceptionSchema,
  StopInferenceSchedulerRequestSchema,
  StopInferenceSchedulerResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceStopinferenceschedulerModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceStopinferencescheduler = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InferenceSchedulerArn: InferenceSchedulerArnSchema,
    InferenceSchedulerIdentifier: InferenceSchedulerIdentifierSchema,
    InferenceSchedulerName: InferenceSchedulerNameSchema,
    InferenceSchedulerStatus: InferenceSchedulerStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelArn: ModelArnSchema,
    ModelName: ModelNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopInferenceSchedulerRequest: StopInferenceSchedulerRequestSchema,
    StopInferenceSchedulerResponse: StopInferenceSchedulerResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceStopinferenceschedulerModel.StopInferenceSchedulerHeaders,
      body: 'StopInferenceSchedulerRequest',
      response: {
        200: 'StopInferenceSchedulerResponse',
        480: 'ValidationException',
        481: 'ConflictException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Stops an inference scheduler. ',
        operationId: 'StopInferenceScheduler',
      },
    },
  )
