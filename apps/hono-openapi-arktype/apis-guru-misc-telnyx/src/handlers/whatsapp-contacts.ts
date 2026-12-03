import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import {
  CheckContactRequestBodySchema,
  CheckContactResponseResponse,
  GenericErrorResponseResponse,
} from '../components'

export const whatsappContactsHandler = new Hono().post(
  '/whatsapp_contacts',
  describeRoute({
    deprecated: false,
    description:
      "Verify that a phone number belongs to a valid WhatsApp account. You must ensure that the status is valid before you can message a user, and you'll get their WhatsApp ID to use for messaging.",
    operationId: 'checkContact',
    responses: { '200': CheckContactResponseResponse, default: GenericErrorResponseResponse },
    summary: 'Check Contact',
    tags: ['WhatsApp Contacts'],
  }),
  validator('json', CheckContactRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
