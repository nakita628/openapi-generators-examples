import { Hono } from 'hono'
import { getFeedbackFeedbackIdHandler } from '../routes'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  getFeedbackFeedbackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
