import { Hono } from 'hono'
import {
  getMessagesHandler,
  postMessagesHandler,
  getMessagesIdHandler,
  deleteMessagesIdHandler,
  patchMessagesIdHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    getMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages',
    postMessagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:id',
    getMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messages/:id',
    deleteMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messages/:id',
    patchMessagesIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
