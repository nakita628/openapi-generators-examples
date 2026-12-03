import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateUserRequestSchema } from '../components'

export const whatsappUsersHandler = new Hono()
  .get(
    '/whatsapp_users/:whatsapp_user_id',
    sValidator('param', v.object({ whatsapp_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_users/:whatsapp_user_id',
    sValidator('param', v.object({ whatsapp_user_id: v.string() })),
    sValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
