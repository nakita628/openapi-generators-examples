import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteVariableRequestSchema,
  DeleteVariableResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletevariableModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletevariable = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteVariableRequest: DeleteVariableRequestSchema,
    DeleteVariableResult: DeleteVariableResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteVariable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeletevariableModel.DeleteVariableHeaders,
    body: 'DeleteVariableRequest',
    response: {
      200: 'DeleteVariableResult',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a variable.</p> <p>You can't delete variables that are included in an event type in Amazon Fraud Detector.</p> <p>Amazon Fraud Detector automatically deletes model output variables and SageMaker model output variables when you delete the model. You can't delete these variables manually.</p> <p>When you delete a variable, Amazon Fraud Detector permanently deletes that variable and the data is no longer stored in Amazon Fraud Detector.</p>",
      operationId: 'DeleteVariable',
    },
  })
