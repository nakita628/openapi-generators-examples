import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateWhatsAppMessageRequestSchema,
  MarkMessageAsReadRequestBodySchema,
} from '../components'

export const whatsappMessagesHandler = new Hono()
  .post('/whatsapp_messages', sValidator('json', CreateWhatsAppMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/whatsapp_messages/:message_id',
    sValidator('param', type({ message_id: 'string' })),
    sValidator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
