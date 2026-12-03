import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteEntityTypeRequestSchema,
  DeleteEntityTypeResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeleteentitytypeModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeleteentitytype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEntityTypeRequest: DeleteEntityTypeRequestSchema,
    DeleteEntityTypeResult: DeleteEntityTypeResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEntityType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeleteentitytypeModel.DeleteEntityTypeHeaders,
    body: 'DeleteEntityTypeRequest',
    response: {
      200: 'DeleteEntityTypeResult',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an entity type.</p> <p>You cannot delete an entity type that is included in an event type.</p> <p>When you delete an entity type, Amazon Fraud Detector permanently deletes that entity type and the data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteEntityType',
    },
  })
