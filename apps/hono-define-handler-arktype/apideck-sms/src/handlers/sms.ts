import { Hono } from 'hono'
import {
  getSmsMessagesHandler,
  postSmsMessagesHandler,
  getSmsMessagesIdHandler,
  deleteSmsMessagesIdHandler,
  patchSmsMessagesIdHandler,
} from '../routes'

export const smsHandler = new Hono()
  .get(
    '/sms/messages',
    getSmsMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/messages',
    postSmsMessagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/messages/:id',
    getSmsMessagesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sms/messages/:id',
    deleteSmsMessagesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sms/messages/:id',
    patchSmsMessagesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
