import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DescribeFeedbackResponseSchema,
  InsightFeedbackSchema,
  InsightFeedbackOptionSchema,
  InsightIdSchema,
  InternalServerExceptionSchema,
  PutFeedbackResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { FeedbackModel } from './model'

export const feedback = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DescribeFeedbackResponse: DescribeFeedbackResponseSchema,
    InsightFeedback: InsightFeedbackSchema,
    InsightFeedbackOption: InsightFeedbackOptionSchema,
    InsightId: InsightIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutFeedbackResponse: PutFeedbackResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/feedback', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FeedbackModel.PutFeedbackHeaders,
    body: FeedbackModel.PutFeedbackBody,
    response: {
      200: 'PutFeedbackResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: ' Collects customer feedback about the specified insight. ',
      operationId: 'PutFeedback',
    },
  })
  .post('/feedback', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FeedbackModel.DescribeFeedbackHeaders,
    body: FeedbackModel.DescribeFeedbackBody,
    response: {
      200: 'DescribeFeedbackResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns the most recent feedback submitted in the current Amazon Web Services account and Region. ',
      operationId: 'DescribeFeedback',
    },
  })
