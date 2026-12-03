import { Hono } from 'hono'
import {
  getWhatsappUsersWhatsappUserIdHandler,
  patchWhatsappUsersWhatsappUserIdHandler,
} from '../routes'

export const whatsappUsersHandler = new Hono()
  .get(
    '/whatsapp_users/:whatsapp_user_id',
    getWhatsappUsersWhatsappUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/whatsapp_users/:whatsapp_user_id',
    patchWhatsappUsersWhatsappUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
