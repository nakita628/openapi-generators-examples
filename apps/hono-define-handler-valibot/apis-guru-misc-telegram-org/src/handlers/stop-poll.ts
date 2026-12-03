import { Hono } from 'hono'
import { postStopPollHandler } from '../routes'

export const stopPollHandler = new Hono().post(
  '/stopPoll',
  postStopPollHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
