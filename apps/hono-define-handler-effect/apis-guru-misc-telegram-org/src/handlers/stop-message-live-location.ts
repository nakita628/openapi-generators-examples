import { Hono } from 'hono'
import { postStopMessageLiveLocationHandler } from '../routes'

export const stopMessageLiveLocationHandler = new Hono().post(
  '/stopMessageLiveLocation',
  postStopMessageLiveLocationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
