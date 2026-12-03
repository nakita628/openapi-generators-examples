import { Hono } from 'hono'
import { postWhatsappMessagesHandler, patchWhatsappMessagesMessageIdHandler } from '../routes'

export const whatsappMessagesHandler = new Hono()
  .post(
    '/whatsapp_messages',
    postWhatsappMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/whatsapp_messages/:message_id',
    patchWhatsappMessagesMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
