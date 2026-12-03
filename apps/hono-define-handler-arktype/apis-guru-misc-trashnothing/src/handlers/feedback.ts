import { Hono } from 'hono'
import { postFeedbackHandler } from '../routes'

export const feedbackHandler = new Hono().post(
  '/feedback',
  postFeedbackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
