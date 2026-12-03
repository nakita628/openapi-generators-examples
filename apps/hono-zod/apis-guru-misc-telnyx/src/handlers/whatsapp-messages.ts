import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateWhatsAppMessageRequestSchema,
  MarkMessageAsReadRequestBodySchema,
} from '../components'

export const whatsappMessagesHandler = new Hono()
  .post('/whatsapp_messages', sValidator('json', CreateWhatsAppMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/whatsapp_messages/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
