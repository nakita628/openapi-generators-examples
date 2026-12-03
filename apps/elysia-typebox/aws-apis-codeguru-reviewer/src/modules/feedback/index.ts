import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ListRecommendationFeedbackResponseSchema,
  NextTokenSchema,
  PutRecommendationFeedbackResponseSchema,
  ReactionSchema,
  ReactionsSchema,
  RecommendationFeedbackSummariesSchema,
  RecommendationFeedbackSummarySchema,
  RecommendationIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UserIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { FeedbackModel } from './model'

export const feedback = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListRecommendationFeedbackResponse: ListRecommendationFeedbackResponseSchema,
    NextToken: NextTokenSchema,
    PutRecommendationFeedbackResponse: PutRecommendationFeedbackResponseSchema,
    Reaction: ReactionSchema,
    Reactions: ReactionsSchema,
    RecommendationFeedbackSummaries: RecommendationFeedbackSummariesSchema,
    RecommendationFeedbackSummary: RecommendationFeedbackSummarySchema,
    RecommendationId: RecommendationIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserId: UserIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/feedback/:CodeReviewArn/RecommendationFeedback', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FeedbackModel.ListRecommendationFeedbackParams,
    query: FeedbackModel.ListRecommendationFeedbackQuery,
    headers: FeedbackModel.ListRecommendationFeedbackHeaders,
    response: {
      200: 'ListRecommendationFeedbackResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RecommendationFeedbackSummary.html">RecommendationFeedbackSummary</a> objects that contain customer recommendation feedback for all CodeGuru Reviewer users.',
      operationId: 'ListRecommendationFeedback',
    },
  })
  .put('/feedback', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FeedbackModel.PutRecommendationFeedbackHeaders,
    body: FeedbackModel.PutRecommendationFeedbackBody,
    response: {
      200: 'PutRecommendationFeedbackResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Stores customer feedback for a CodeGuru Reviewer recommendation. When this API is called again with different reactions the previous feedback is overwritten.',
      operationId: 'PutRecommendationFeedback',
    },
  })
