import { Hono } from 'hono'
import { postV1OrderFeedbackHandler, postV1OrderScreenHandler } from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/order/feedback',
    postV1OrderFeedbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/order/screen',
    postV1OrderScreenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
