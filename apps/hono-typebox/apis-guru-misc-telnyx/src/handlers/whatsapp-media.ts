import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MediaRequestBodySchema } from '../components'

export const whatsappMediaHandler = new Hono()
  .post('/whatsapp_media', tbValidator('form', MediaRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    tbValidator('param', Type.Object({ whatsapp_user_id: Type.String(), media_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    tbValidator('param', Type.Object({ whatsapp_user_id: Type.String(), media_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
