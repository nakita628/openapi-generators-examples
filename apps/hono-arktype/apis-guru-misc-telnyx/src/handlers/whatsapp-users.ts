import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateUserRequestSchema } from '../components'

export const whatsappUsersHandler = new Hono()
  .get(
    '/whatsapp_users/:whatsapp_user_id',
    sValidator('param', type({ whatsapp_user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_users/:whatsapp_user_id',
    sValidator('param', type({ whatsapp_user_id: 'string' })),
    sValidator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
