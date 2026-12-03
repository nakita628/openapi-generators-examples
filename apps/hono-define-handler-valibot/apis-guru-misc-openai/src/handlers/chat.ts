import { Hono } from 'hono'
import { postChatCompletionsHandler } from '../routes'

export const chatHandler = new Hono().post(
  '/chat/completions',
  postChatCompletionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
