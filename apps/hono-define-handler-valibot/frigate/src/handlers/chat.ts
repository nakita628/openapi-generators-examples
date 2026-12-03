import { Hono } from 'hono'
import { getChatToolsHandler, postChatExecuteHandler, postChatCompletionHandler } from '../routes'

export const chatHandler = new Hono()
  .get(
    '/chat/tools',
    getChatToolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/execute',
    postChatExecuteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/completion',
    postChatCompletionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
