import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteModelVersionRequestSchema,
  DeleteModelVersionResultSchema,
  InternalServerExceptionSchema,
  ModelTypeEnumSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  FloatVersionStringSchema,
  ModelIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletemodelversionModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletemodelversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteModelVersionRequest: DeleteModelVersionRequestSchema,
    DeleteModelVersionResult: DeleteModelVersionResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    FloatVersionString: FloatVersionStringSchema,
    ModelIdentifier: ModelIdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModelVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeletemodelversionModel.DeleteModelVersionHeaders,
    body: 'DeleteModelVersionRequest',
    response: {
      200: 'DeleteModelVersionResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a model version.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model version, Amazon Fraud Detector permanently deletes that model version and the data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteModelVersion',
    },
  })
