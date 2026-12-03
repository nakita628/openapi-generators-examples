import { Elysia, t } from 'elysia'
import { CommandSchema, ContactSchema } from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({ Command: CommandSchema, Contact: ContactSchema })
  .get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.mirrorContactsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contacts'],
      description: 'Retrieves a list of contacts for the authenticated user.',
      operationId: 'mirror.contacts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .post('/contacts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.mirrorContactsInsertQuery,
    body: 'Contact',
    response: { 200: t.Void() },
    detail: {
      tags: ['contacts'],
      description: 'Inserts a new contact.',
      operationId: 'mirror.contacts.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .get('/contacts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.mirrorContactsGetParams,
    query: ContactsModel.mirrorContactsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contacts'],
      description: 'Gets a single contact by ID.',
      operationId: 'mirror.contacts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .put('/contacts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.mirrorContactsUpdateParams,
    query: ContactsModel.mirrorContactsUpdateQuery,
    body: 'Contact',
    response: { 200: t.Void() },
    detail: {
      tags: ['contacts'],
      description: 'Updates a contact in place.',
      operationId: 'mirror.contacts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .delete('/contacts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.mirrorContactsDeleteParams,
    query: ContactsModel.mirrorContactsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contacts'],
      description: 'Deletes a contact.',
      operationId: 'mirror.contacts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .patch('/contacts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.mirrorContactsPatchParams,
    query: ContactsModel.mirrorContactsPatchQuery,
    body: 'Contact',
    response: { 200: t.Void() },
    detail: {
      tags: ['contacts'],
      description: 'Updates a contact in place. This method supports patch semantics.',
      operationId: 'mirror.contacts.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
