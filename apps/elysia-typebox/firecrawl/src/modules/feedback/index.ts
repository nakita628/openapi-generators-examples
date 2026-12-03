import { Elysia } from 'elysia'
import {
  EndpointFeedbackRequestSchema,
  FeedbackErrorResponseSchema,
  FeedbackResponseSchema,
  SearchFeedbackRequestSchema,
} from '../../components/schemas'
import { FeedbackModel } from './model'

export const feedback = new Elysia()
  .model({
    EndpointFeedbackRequest: EndpointFeedbackRequestSchema,
    FeedbackErrorResponse: FeedbackErrorResponseSchema,
    FeedbackResponse: FeedbackResponseSchema,
    SearchFeedbackRequest: SearchFeedbackRequestSchema,
  })
  .post('/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointFeedbackRequest',
    response: {
      200: 'FeedbackResponse',
      400: 'FeedbackErrorResponse',
      403: 'FeedbackErrorResponse',
      404: 'FeedbackErrorResponse',
      409: 'FeedbackErrorResponse',
      500: 'FeedbackErrorResponse',
    },
    detail: {
      tags: ['Feedback'],
      summary: 'Submit feedback for a v2 job',
      operationId: 'submitEndpointFeedback',
      security: [{ bearerAuth: [] }],
    },
  })
