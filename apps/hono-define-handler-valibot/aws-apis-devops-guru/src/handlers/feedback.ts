import { Hono } from 'hono'
import { putFeedbackHandler, postFeedbackHandler } from '../routes'

export const feedbackHandler = new Hono()
  .put(
    '/feedback',
    putFeedbackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feedback',
    postFeedbackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
