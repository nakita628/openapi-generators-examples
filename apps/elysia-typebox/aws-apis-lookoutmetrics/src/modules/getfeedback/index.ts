import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanSchema,
  GetFeedbackResponseSchema,
  InternalServerExceptionSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TimeSeriesFeedbackSchema,
  TimeSeriesFeedbackListSchema,
  TimeSeriesIdSchema,
  TooManyRequestsExceptionSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetfeedbackModel } from './model'

export const getfeedback = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    GetFeedbackResponse: GetFeedbackResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimeSeriesFeedback: TimeSeriesFeedbackSchema,
    TimeSeriesFeedbackList: TimeSeriesFeedbackListSchema,
    TimeSeriesId: TimeSeriesIdSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetFeedback', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetfeedbackModel.GetFeedbackQuery,
    headers: GetfeedbackModel.GetFeedbackHeaders,
    body: GetfeedbackModel.GetFeedbackBody,
    response: {
      200: 'GetFeedbackResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Get feedback for an anomaly group.',
      operationId: 'GetFeedback',
    },
  })
