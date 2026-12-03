import { Hono } from 'hono'
import { getContactsHandler, postContactsHandler } from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    getContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts',
    postContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
