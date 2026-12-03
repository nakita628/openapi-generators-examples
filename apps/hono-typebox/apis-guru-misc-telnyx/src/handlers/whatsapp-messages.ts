import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateWhatsAppMessageRequestSchema,
  MarkMessageAsReadRequestBodySchema,
} from '../components'

export const whatsappMessagesHandler = new Hono()
  .post('/whatsapp_messages', tbValidator('json', CreateWhatsAppMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/whatsapp_messages/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
