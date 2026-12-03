import { Hono } from 'hono'
import { getGetChatHistoryHandler, postGetChatHistoryHandler } from '../routes'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    getGetChatHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getChatHistory',
    postGetChatHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
