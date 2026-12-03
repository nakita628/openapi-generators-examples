import { Hono } from 'hono'
import { postSetChatDescriptionHandler } from '../routes'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  postSetChatDescriptionHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
