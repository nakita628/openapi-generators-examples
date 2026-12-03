import { Hono } from 'hono'
import { postSendMessageHandler } from '../routes'

export const sendMessageHandler = new Hono().post(
  '/sendMessage',
  postSendMessageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
