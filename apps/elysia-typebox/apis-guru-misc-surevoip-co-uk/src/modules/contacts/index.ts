import { Elysia, t } from 'elysia'
import { ContactsModel } from './model'

export const contacts = new Elysia().get('/contacts', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['contacts'], summary: 'List contacts', operationId: 'getContacts' },
})
