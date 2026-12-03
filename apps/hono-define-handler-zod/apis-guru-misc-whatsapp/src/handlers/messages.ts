import { Hono } from 'hono'
import { postMessagesHandler, putMessagesMessageIDHandler } from '../routes'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    postMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/messages/:MessageID',
    putMessagesMessageIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
