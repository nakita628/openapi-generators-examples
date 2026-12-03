import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { WebhookPayloadSchema } from '../components'

export const whatsappHandler = new Hono().post(
  '/whatsapp/webhooks',
  sValidator('json', WebhookPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
