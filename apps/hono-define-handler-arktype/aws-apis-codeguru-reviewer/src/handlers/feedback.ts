import { Hono } from 'hono'
import {
  getFeedbackCodeReviewArnRecommendationIdHandler,
  getFeedbackCodeReviewArnRecommendationFeedbackHandler,
  putFeedbackHandler,
} from '../routes'

export const feedbackHandler = new Hono()
  .get(
    '/feedback/:CodeReviewArn#RecommendationId',
    getFeedbackCodeReviewArnRecommendationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feedback/:CodeReviewArn/RecommendationFeedback',
    getFeedbackCodeReviewArnRecommendationFeedbackHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/feedback',
    putFeedbackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
