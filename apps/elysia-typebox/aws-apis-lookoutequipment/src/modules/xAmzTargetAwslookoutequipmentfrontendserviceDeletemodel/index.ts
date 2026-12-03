import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteModelRequestSchema,
  InternalServerExceptionSchema,
  ModelNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDeletemodelModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDeletemodel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteModelRequest: DeleteModelRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelName: ModelNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwslookoutequipmentfrontendserviceDeletemodelModel.DeleteModelHeaders,
      body: 'DeleteModelRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'ThrottlingException',
        482: 'InternalServerException',
        483: 'ConflictException',
        484: 'AccessDeniedException',
        485: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          'Deletes an ML model currently available for Amazon Lookout for Equipment. This will prevent it from being used with an inference scheduler, even one that is already set up. ',
        operationId: 'DeleteModel',
      },
    },
  )
