import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { WebhookPayloadSchema } from '../components'

export const whatsappHandler = new Hono().post(
  '/whatsapp/webhooks',
  tbValidator('json', WebhookPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
