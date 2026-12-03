import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteDetectorVersionRequestSchema,
  DeleteDetectorVersionResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletedetectorversionModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletedetectorversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteDetectorVersionRequest: DeleteDetectorVersionRequestSchema,
    DeleteDetectorVersionResult: DeleteDetectorVersionResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetectorVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeDeletedetectorversionModel.DeleteDetectorVersionHeaders,
      body: 'DeleteDetectorVersionRequest',
      response: {
        200: 'DeleteDetectorVersionResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'ConflictException',
        485: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the detector version. You cannot delete detector versions that are in <code>ACTIVE</code> status.</p> <p>When you delete a detector version, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>',
        operationId: 'DeleteDetectorVersion',
      },
    },
  )
