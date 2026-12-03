import { Hono } from 'hono'
import { getWhatsappExternalIdHandler } from '../routes'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  getWhatsappExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
