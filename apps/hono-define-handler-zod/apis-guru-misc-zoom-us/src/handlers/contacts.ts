import { Hono } from 'hono'
import { getContactsHandler } from '../routes'

export const contactsHandler = new Hono().get(
  '/contacts',
  getContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
