import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateWhatsAppMessageRequestSchema,
  MarkMessageAsReadRequestBodySchema,
  GenericErrorResponseResponse,
  WhatsAppMessageResponseResponse,
} from '../components'

export const whatsappMessagesHandler = new Hono()
  .post(
    '/whatsapp_messages',
    describeRoute({
      deprecated: false,
      description: 'Send text messages, media/documents, and message templates to your customers.',
      operationId: 'sendMessage',
      responses: { '200': WhatsAppMessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send Message',
      tags: ['WhatsApp Messages'],
    }),
    validator('json', CreateWhatsAppMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_messages/:message_id',
    describeRoute({
      deprecated: false,
      description: 'Mark a message as read.',
      operationId: 'markMessageAsRead',
      responses: {
        '204': { description: 'Request successful, empty response body.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Mark Message As Read',
      tags: ['WhatsApp Messages'],
    }),
    validator('param', v.object({ message_id: v.string() })),
    validator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
