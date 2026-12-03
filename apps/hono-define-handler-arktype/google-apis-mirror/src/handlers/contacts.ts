import { Hono } from 'hono'
import {
  getContactsHandler,
  postContactsHandler,
  getContactsIdHandler,
  putContactsIdHandler,
  deleteContactsIdHandler,
  patchContactsIdHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    getContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts',
    postContactsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contacts/:id',
    getContactsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contacts/:id',
    putContactsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contacts/:id',
    deleteContactsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contacts/:id',
    patchContactsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
