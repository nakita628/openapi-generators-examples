import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DetectorVersionStatusSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateDetectorVersionStatusRequestSchema,
  UpdateDetectorVersionStatusResultSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatedetectorversionstatusModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatedetectorversionstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DetectorVersionStatus: DetectorVersionStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDetectorVersionStatusRequest: UpdateDetectorVersionStatusRequestSchema,
    UpdateDetectorVersionStatusResult: UpdateDetectorVersionStatusResultSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeUpdatedetectorversionstatusModel.UpdateDetectorVersionStatusHeaders,
      body: 'UpdateDetectorVersionStatusRequest',
      response: {
        200: 'UpdateDetectorVersionStatusResult',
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
          'Updates the detector version’s status. You can perform the following promotions or demotions using <code>UpdateDetectorVersionStatus</code>: <code>DRAFT</code> to <code>ACTIVE</code>, <code>ACTIVE</code> to <code>INACTIVE</code>, and <code>INACTIVE</code> to <code>ACTIVE</code>.',
        operationId: 'UpdateDetectorVersionStatus',
      },
    },
  )
