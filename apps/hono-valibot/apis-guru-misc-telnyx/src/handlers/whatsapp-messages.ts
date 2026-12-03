import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateWhatsAppMessageRequestSchema,
  MarkMessageAsReadRequestBodySchema,
} from '../components'

export const whatsappMessagesHandler = new Hono()
  .post('/whatsapp_messages', sValidator('json', CreateWhatsAppMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/whatsapp_messages/:message_id',
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
