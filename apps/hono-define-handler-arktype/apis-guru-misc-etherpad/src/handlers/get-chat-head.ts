import { Hono } from 'hono'
import { getGetChatHeadHandler, postGetChatHeadHandler } from '../routes'

export const getChatHeadHandler = new Hono()
  .get(
    '/getChatHead',
    getGetChatHeadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getChatHead',
    postGetChatHeadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
