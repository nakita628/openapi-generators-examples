import { Hono } from 'hono'
import { postWhatsappSendMessageHandler, getWhatsappStatisticsEventsHandler } from '../routes'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    postWhatsappSendMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whatsapp/statistics/events',
    getWhatsappStatisticsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
