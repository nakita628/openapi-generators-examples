import { Hono } from 'hono'
import { postFeedbackHandler } from '../routes'

export const feedbackHandler = new Hono().post(
  '/feedback',
  postFeedbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
