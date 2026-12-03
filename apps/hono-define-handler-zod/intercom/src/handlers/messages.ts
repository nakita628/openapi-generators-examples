import { Hono } from 'hono'
import {
  postMessagesHandler,
  getMessagesWhatsappStatusHandler,
  getMessagesStatusHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    postMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/whatsapp/status',
    getMessagesWhatsappStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/status',
    getMessagesStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
