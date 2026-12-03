import { Hono } from 'hono'
import { getSendFeedbackHandler, postSendFeedbackHandler } from '../routes'

export const sendFeedbackHandler = new Hono()
  .get(
    '/send-feedback',
    getSendFeedbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/send-feedback',
    postSendFeedbackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
