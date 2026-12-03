import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteInferenceSchedulerRequestSchema,
  InferenceSchedulerIdentifierSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDeleteinferenceschedulerModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDeleteinferencescheduler = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteInferenceSchedulerRequest: DeleteInferenceSchedulerRequestSchema,
    InferenceSchedulerIdentifier: InferenceSchedulerIdentifierSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceDeleteinferenceschedulerModel.DeleteInferenceSchedulerHeaders,
      body: 'DeleteInferenceSchedulerRequest',
      response: {
        200: t.Void(),
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ConflictException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Deletes an inference scheduler that has been set up. Already processed output results are not affected. ',
        operationId: 'DeleteInferenceScheduler',
      },
    },
  )
