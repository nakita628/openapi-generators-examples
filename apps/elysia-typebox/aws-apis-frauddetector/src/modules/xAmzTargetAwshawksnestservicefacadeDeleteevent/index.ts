import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteAuditHistorySchema,
  DeleteEventRequestSchema,
  DeleteEventResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeleteeventModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeleteevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteAuditHistory: DeleteAuditHistorySchema,
    DeleteEventRequest: DeleteEventRequestSchema,
    DeleteEventResult: DeleteEventResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeleteeventModel.DeleteEventHeaders,
    body: 'DeleteEventRequest',
    response: {
      200: 'DeleteEventResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified event.</p> <p>When you delete an event, Amazon Fraud Detector permanently deletes that event and the event data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteEvent',
    },
  })
