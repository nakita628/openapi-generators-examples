import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteModelRequestSchema,
  DeleteModelResultSchema,
  InternalServerExceptionSchema,
  ModelTypeEnumSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ModelIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletemodelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletemodel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteModelRequest: DeleteModelRequestSchema,
    DeleteModelResult: DeleteModelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    ModelIdentifier: ModelIdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeletemodelModel.DeleteModelHeaders,
    body: 'DeleteModelRequest',
    response: {
      200: 'DeleteModelResult',
      480: 'ConflictException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a model.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model, Amazon Fraud Detector permanently deletes that model and the data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteModel',
    },
  })
