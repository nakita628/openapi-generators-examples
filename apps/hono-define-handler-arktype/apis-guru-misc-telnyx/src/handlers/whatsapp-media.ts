import { Hono } from 'hono'
import {
  postWhatsappMediaHandler,
  getWhatsappMediaWhatsappUserIdMediaIdHandler,
  deleteWhatsappMediaWhatsappUserIdMediaIdHandler,
} from '../routes'

export const whatsappMediaHandler = new Hono()
  .post(
    '/whatsapp_media',
    postWhatsappMediaHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    getWhatsappMediaWhatsappUserIdMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    deleteWhatsappMediaWhatsappUserIdMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
