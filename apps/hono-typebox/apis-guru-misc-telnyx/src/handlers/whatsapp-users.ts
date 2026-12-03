import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateUserRequestSchema } from '../components'

export const whatsappUsersHandler = new Hono()
  .get(
    '/whatsapp_users/:whatsapp_user_id',
    tbValidator('param', Type.Object({ whatsapp_user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_users/:whatsapp_user_id',
    tbValidator('param', Type.Object({ whatsapp_user_id: Type.String() })),
    tbValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
