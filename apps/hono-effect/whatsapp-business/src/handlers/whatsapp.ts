import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WebhookPayloadSchema } from '../components'

export const whatsappHandler = new Hono().post(
  '/whatsapp/webhooks',
  sValidator('json', Schema.toStandardSchemaV1(WebhookPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
