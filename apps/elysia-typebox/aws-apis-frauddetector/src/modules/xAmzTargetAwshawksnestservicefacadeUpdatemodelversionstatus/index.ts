import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ModelTypeEnumSchema,
  ModelVersionStatusSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateModelVersionStatusRequestSchema,
  UpdateModelVersionStatusResultSchema,
  ValidationExceptionSchema,
  FloatVersionStringSchema,
  ModelIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatemodelversionstatusModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatemodelversionstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    ModelVersionStatus: ModelVersionStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateModelVersionStatusRequest: UpdateModelVersionStatusRequestSchema,
    UpdateModelVersionStatusResult: UpdateModelVersionStatusResultSchema,
    ValidationException: ValidationExceptionSchema,
    FloatVersionString: FloatVersionStringSchema,
    ModelIdentifier: ModelIdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersionStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeUpdatemodelversionstatusModel.UpdateModelVersionStatusHeaders,
      body: 'UpdateModelVersionStatusRequest',
      response: {
        200: 'UpdateModelVersionStatusResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the status of a model version.</p> <p>You can perform the following status updates:</p> <ol> <li> <p>Change the <code>TRAINING_IN_PROGRESS</code> status to <code>TRAINING_CANCELLED</code>.</p> </li> <li> <p>Change the <code>TRAINING_COMPLETE</code> status to <code>ACTIVE</code>.</p> </li> <li> <p>Change <code>ACTIVE</code> to <code>INACTIVE</code>.</p> </li> </ol>',
        operationId: 'UpdateModelVersionStatus',
      },
    },
  )
