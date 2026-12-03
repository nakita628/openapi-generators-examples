import { Hono } from 'hono'
import { postChatTokenizeHandler } from '../routes'

export const chatTokenizeHandler = new Hono().post(
  '/chat_tokenize',
  postChatTokenizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
