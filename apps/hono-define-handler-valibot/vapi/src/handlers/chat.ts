import { Hono } from 'hono'
import {
  getChatHandler,
  postChatHandler,
  getChatIdHandler,
  deleteChatIdHandler,
  postChatResponsesHandler,
} from '../routes'

export const chatHandler = new Hono()
  .get(
    '/chat',
    getChatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat',
    postChatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/:id',
    getChatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/:id',
    deleteChatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/responses',
    postChatResponsesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
