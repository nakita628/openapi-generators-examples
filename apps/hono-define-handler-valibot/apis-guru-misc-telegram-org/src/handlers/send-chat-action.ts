import { Hono } from 'hono'
import { postSendChatActionHandler } from '../routes'

export const sendChatActionHandler = new Hono().post(
  '/sendChatAction',
  postSendChatActionHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
