import { Hono } from 'hono'
import { postWhatsappWebhooksHandler } from '../routes'

export const whatsappHandler = new Hono().post(
  '/whatsapp/webhooks',
  postWhatsappWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
