import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MediaRequestBodySchema } from '../components'

export const whatsappMediaHandler = new Hono()
  .post('/whatsapp_media', sValidator('form', MediaRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    sValidator('param', type({ whatsapp_user_id: 'string', media_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    sValidator('param', type({ whatsapp_user_id: 'string', media_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
