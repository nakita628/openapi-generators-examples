import { Hono } from 'hono'
import {
  getMessagesHandler,
  postMessagesDownloadHandler,
  getMessagesDownloadDownloadUuidHandler,
  getMessagesMsgIdHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    getMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/download',
    postMessagesDownloadHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/download/:download_uuid',
    getMessagesDownloadDownloadUuidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:msg_id',
    getMessagesMsgIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
