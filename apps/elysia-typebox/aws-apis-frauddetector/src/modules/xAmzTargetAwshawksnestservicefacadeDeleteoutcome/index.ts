import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteOutcomeRequestSchema,
  DeleteOutcomeResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeleteoutcomeModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeleteoutcome = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteOutcomeRequest: DeleteOutcomeRequestSchema,
    DeleteOutcomeResult: DeleteOutcomeResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteOutcome', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeleteoutcomeModel.DeleteOutcomeHeaders,
    body: 'DeleteOutcomeRequest',
    response: {
      200: 'DeleteOutcomeResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an outcome.</p> <p>You cannot delete an outcome that is used in a rule version.</p> <p>When you delete an outcome, Amazon Fraud Detector permanently deletes that outcome and the data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteOutcome',
    },
  })
