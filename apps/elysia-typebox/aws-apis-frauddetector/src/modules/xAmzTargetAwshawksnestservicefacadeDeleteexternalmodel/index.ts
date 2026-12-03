import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteExternalModelRequestSchema,
  DeleteExternalModelResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  SageMakerEndpointIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeleteexternalmodelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeleteexternalmodel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteExternalModelRequest: DeleteExternalModelRequestSchema,
    DeleteExternalModelResult: DeleteExternalModelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    SageMakerEndpointIdentifier: SageMakerEndpointIdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeleteexternalmodelModel.DeleteExternalModelHeaders,
    body: 'DeleteExternalModelRequest',
    response: {
      200: 'DeleteExternalModelResult',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes a SageMaker model from Amazon Fraud Detector.</p> <p>You can remove an Amazon SageMaker model if it is not associated with a detector version. Removing a SageMaker model disconnects it from Amazon Fraud Detector, but the model remains available in SageMaker.</p>',
      operationId: 'DeleteExternalModel',
    },
  })
