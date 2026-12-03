import { Hono } from 'hono'
import {
  getContactContactIdHandler,
  deleteContactContactIdHandler,
  postContactHandler,
} from '../routes'

export const contactHandler = new Hono()
  .get(
    '/contact/:contactId',
    getContactContactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contact/:contactId',
    deleteContactContactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact',
    postContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
