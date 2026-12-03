import { Hono } from 'hono'
import { postContactsHandler } from '../routes'

export const contactsHandler = new Hono().post(
  '/contacts',
  postContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
