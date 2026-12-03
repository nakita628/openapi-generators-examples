import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MediaRequestBodySchema } from '../components'

export const whatsappMediaHandler = new Hono()
  .post('/whatsapp_media', sValidator('form', MediaRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    sValidator('param', v.object({ whatsapp_user_id: v.string(), media_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    sValidator('param', v.object({ whatsapp_user_id: v.string(), media_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
