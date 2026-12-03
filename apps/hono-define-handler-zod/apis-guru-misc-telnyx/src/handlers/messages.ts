import { Hono } from 'hono'
import {
  postMessagesHandler,
  postMessagesLongCodeHandler,
  postMessagesNumberPoolHandler,
  postMessagesShortCodeHandler,
  getMessagesIdHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    postMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/long_code',
    postMessagesLongCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/number_pool',
    postMessagesNumberPoolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/short_code',
    postMessagesShortCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:id',
    getMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
