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
  StartInferenceSchedulerRequestSchema,
  StartInferenceSchedulerResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceStartinferenceschedulerModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceStartinferencescheduler = new Elysia()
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
    StartInferenceSchedulerRequest: StartInferenceSchedulerRequestSchema,
    StartInferenceSchedulerResponse: StartInferenceSchedulerResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceStartinferenceschedulerModel.StartInferenceSchedulerHeaders,
      body: 'StartInferenceSchedulerRequest',
      response: {
        200: 'StartInferenceSchedulerResponse',
        480: 'ValidationException',
        481: 'ConflictException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Starts an inference scheduler. ',
        operationId: 'StartInferenceScheduler',
      },
    },
  )
