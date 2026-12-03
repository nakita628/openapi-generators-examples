import { Elysia } from 'elysia'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.ContactsGetQuery,
    response: { 200: ContactsModel.ContactsGetResponse200 },
    detail: { tags: ['contacts'], operationId: 'ContactsGet' },
  })
  .post('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.ContactsPOSTQuery,
    response: { 200: ContactsModel.ContactsPOSTResponse200 },
    detail: { tags: ['contacts'], operationId: 'ContactsPOST' },
  })
