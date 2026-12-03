import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UpdateUserRequestSchema,
  GenericErrorResponseResponse,
  WhatsAppUserResponseResponse,
} from '../components'

export const whatsappUsersHandler = new Hono()
  .get(
    '/whatsapp_users/:whatsapp_user_id',
    describeRoute({
      deprecated: false,
      description: 'Retrieve WhatsApp user information.',
      operationId: 'getUser',
      responses: { '200': WhatsAppUserResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get User',
      tags: ['WhatsApp Users'],
    }),
    validator('param', v.object({ whatsapp_user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_users/:whatsapp_user_id',
    describeRoute({
      description: 'Update webhook URL used for a given WhatsApp user.',
      operationId: 'updateWhatsAppWebhook',
      responses: {
        '204': { description: 'Request successful, empty response body.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update WhatsApp User',
      tags: ['WhatsApp Users'],
    }),
    validator('param', v.object({ whatsapp_user_id: v.string() })),
    validator('json', UpdateUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
