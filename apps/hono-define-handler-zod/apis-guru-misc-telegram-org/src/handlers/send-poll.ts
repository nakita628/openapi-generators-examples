import { Hono } from 'hono'
import { postSendPollHandler } from '../routes'

export const sendPollHandler = new Hono().post(
  '/sendPoll',
  postSendPollHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
