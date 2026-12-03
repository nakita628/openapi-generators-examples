import { Hono } from 'hono'
import {
  postEmailsHandler,
  getEmailsIdHandler,
  putEmailsIdHandler,
  deleteEmailsIdHandler,
} from '../routes'

export const emailsHandler = new Hono()
  .post(
    '/emails',
    postEmailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/:id',
    getEmailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/emails/:id',
    putEmailsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/emails/:id',
    deleteEmailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
