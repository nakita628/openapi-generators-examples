import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteLabelRequestSchema,
  DeleteLabelResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeletelabelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeletelabel = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteLabelRequest: DeleteLabelRequestSchema,
    DeleteLabelResult: DeleteLabelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteLabel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeletelabelModel.DeleteLabelHeaders,
    body: 'DeleteLabelRequest',
    response: {
      200: 'DeleteLabelResult',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a label.</p> <p>You cannot delete labels that are included in an event type in Amazon Fraud Detector.</p> <p>You cannot delete a label assigned to an event ID. You must first delete the relevant event ID.</p> <p>When you delete a label, Amazon Fraud Detector permanently deletes that label and the data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteLabel',
    },
  })
