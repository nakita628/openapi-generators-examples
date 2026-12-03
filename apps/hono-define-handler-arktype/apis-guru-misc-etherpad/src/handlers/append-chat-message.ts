import { Hono } from 'hono'
import { getAppendChatMessageHandler, postAppendChatMessageHandler } from '../routes'

export const appendChatMessageHandler = new Hono()
  .get(
    '/appendChatMessage',
    getAppendChatMessageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appendChatMessage',
    postAppendChatMessageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
