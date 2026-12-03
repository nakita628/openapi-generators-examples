import { Hono } from 'hono'
import { getMessagesMessageIdHandler, getMessagesMessageIdDecodedHandler } from '../routes'

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    getMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:messageId/decoded',
    getMessagesMessageIdDecodedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
