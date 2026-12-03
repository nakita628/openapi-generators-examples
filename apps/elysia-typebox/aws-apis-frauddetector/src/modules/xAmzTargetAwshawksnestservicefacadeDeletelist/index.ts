import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteListRequestSchema,
  DeleteListResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  NoDashIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletelistModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletelist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteListRequest: DeleteListRequestSchema,
    DeleteListResult: DeleteListResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    NoDashIdentifier: NoDashIdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeletelistModel.DeleteListHeaders,
    body: 'DeleteListRequest',
    response: {
      200: 'DeleteListResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p> Deletes the list, provided it is not used in a rule. </p> <p> When you delete a list, Amazon Fraud Detector permanently deletes that list and the elements in the list.</p>',
      operationId: 'DeleteList',
    },
  })
