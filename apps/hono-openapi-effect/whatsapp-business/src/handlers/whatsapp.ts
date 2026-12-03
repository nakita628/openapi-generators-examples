import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { WebhookPayloadSchema } from '../components'

export const whatsappHandler = new Hono().post(
  '/whatsapp/webhooks',
  describeRoute({
    summary: 'Receive incoming WhatsApp messages',
    description:
      'Endpoint for receiving webhook payloads for diverse incoming WhatsApp message types.',
    responses: { '200': { description: 'Webhook received successfully' } },
    security: [{ bearerAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(WebhookPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
