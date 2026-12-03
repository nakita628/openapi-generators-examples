import { Elysia } from 'elysia'
import {
  CheckContactSchema,
  CheckContactRequestBodySchema,
  ErrorSchema,
  ErrorsSchema,
} from '../../components/schemas'
import { WhatsappContactsModel } from './model'

export const whatsappContacts = new Elysia()
  .model({
    CheckContact: CheckContactSchema,
    CheckContactRequestBody: CheckContactRequestBodySchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
  })
  .post('/whatsapp_contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckContactRequestBody',
    response: { 200: WhatsappContactsModel.checkContactResponse200, default: 'Errors' },
    detail: {
      tags: ['WhatsApp Contacts'],
      summary: 'Check Contact',
      description:
        "Verify that a phone number belongs to a valid WhatsApp account. You must ensure that the status is valid before you can message a user, and you'll get their WhatsApp ID to use for messaging.",
      operationId: 'checkContact',
    },
  })
