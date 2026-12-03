import { Hono } from 'hono'
import { getTwilioHandler, postTwilioHandler } from '../routes'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    getTwilioHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/twilio',
    postTwilioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
