import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  InternalServerExceptionSchema,
  PutFeedbackResponseSchema,
  ResourceNotFoundExceptionSchema,
  TimeSeriesIdSchema,
  TooManyRequestsExceptionSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PutfeedbackModel } from './model'

export const putfeedback = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutFeedbackResponse: PutFeedbackResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimeSeriesId: TimeSeriesIdSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/PutFeedback', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutfeedbackModel.PutFeedbackHeaders,
    body: PutfeedbackModel.PutFeedbackBody,
    response: {
      200: 'PutFeedbackResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Add feedback for an anomalous metric.',
      operationId: 'PutFeedback',
    },
  })
