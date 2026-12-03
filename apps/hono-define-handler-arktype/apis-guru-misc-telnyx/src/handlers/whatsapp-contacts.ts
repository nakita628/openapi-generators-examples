import { Hono } from 'hono'
import { postWhatsappContactsHandler } from '../routes'

export const whatsappContactsHandler = new Hono().post(
  '/whatsapp_contacts',
  postWhatsappContactsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
