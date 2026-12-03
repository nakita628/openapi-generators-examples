import { Hono } from 'hono'
import { getMessagesMessageIdHandler, postMessagesMessageIdHandler } from '../routes'

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    getMessagesMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:messageId',
    postMessagesMessageIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
