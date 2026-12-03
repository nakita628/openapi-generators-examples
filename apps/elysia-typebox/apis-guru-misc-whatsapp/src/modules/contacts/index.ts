import { Elysia } from 'elysia'
import {
  CheckContactSchema,
  CheckContactRequestBodySchema,
  CheckContactResponseSchema,
  ErrorSchema,
  MetaSchema,
  ResponseSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    CheckContact: CheckContactSchema,
    CheckContactRequestBody: CheckContactRequestBodySchema,
    CheckContactResponse: CheckContactResponseSchema,
    Error: ErrorSchema,
    Meta: MetaSchema,
    Response: ResponseSchema,
  })
  .post('/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckContactRequestBody',
    response: { 200: 'CheckContactResponse' },
    detail: { tags: ['Contacts'], summary: 'Check-Contact', operationId: 'CheckContact' },
  })
