import { Hono } from 'hono'
import {
  getEmailListsHandler,
  postEmailListsHandler,
  getEmailListsIdHandler,
  deleteEmailListsIdHandler,
  patchEmailListsIdHandler,
} from '../routes'

export const emailListsHandler = new Hono()
  .get(
    '/email-lists',
    getEmailListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email-lists',
    postEmailListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email-lists/:id',
    getEmailListsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/email-lists/:id',
    deleteEmailListsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/email-lists/:id',
    patchEmailListsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
