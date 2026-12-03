import { Elysia } from 'elysia'
import {
  ContactSchema,
  ContactPartialSchema,
  ContactRequestSchema,
  ContactRequestPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    Contact: ContactSchema,
    ContactPartial: ContactPartialSchema,
    ContactRequest: ContactRequestSchema,
    ContactRequestPartial: ContactRequestPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.contacts_listQuery,
    response: {
      200: ContactsModel.contacts_listResponse200,
      400: ContactsModel.contacts_listResponse400,
      401: ContactsModel.contacts_listResponse401,
      403: ContactsModel.contacts_listResponse403,
    },
    detail: {
      tags: ['contacts'],
      description: 'List available contacts managed by the authorized account.',
      operationId: 'contacts_list',
    },
  })
  .post('/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactRequest',
    response: {
      201: 'Contact',
      400: ContactsModel.contacts_createResponse400,
      401: ContactsModel.contacts_createResponse401,
      403: ContactsModel.contacts_createResponse403,
    },
    detail: {
      tags: ['contacts'],
      description: 'Create a new contact.',
      operationId: 'contacts_create',
    },
  })
  .get('/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contacts_readParams,
    response: {
      200: 'Contact',
      401: ContactsModel.contacts_readResponse401,
      403: ContactsModel.contacts_readResponse403,
      404: ContactsModel.contacts_readResponse404,
    },
    detail: {
      tags: ['contacts'],
      description: "Get a contact by it's id",
      operationId: 'contacts_read',
    },
  })
  .put('/contacts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contacts_updateParams,
    body: 'ContactRequest',
    response: {
      200: 'Contact',
      400: ContactsModel.contacts_updateResponse400,
      401: ContactsModel.contacts_updateResponse401,
      403: ContactsModel.contacts_updateResponse403,
      404: ContactsModel.contacts_updateResponse404,
    },
    detail: { tags: ['contacts'], description: 'Update a contact', operationId: 'contacts_update' },
  })
  .delete('/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contacts_destroyParams,
    response: {
      200: 'Contact',
      400: ContactsModel.contacts_destroyResponse400,
      401: ContactsModel.contacts_destroyResponse401,
      403: ContactsModel.contacts_destroyResponse403,
      404: ContactsModel.contacts_destroyResponse404,
    },
    detail: {
      tags: ['contacts'],
      description:
        'Remove a contact.\n\nPlease note, that a contact can only be removed if\nit is not longer in use in a network service or config\nthrough a role assignment.',
      operationId: 'contacts_destroy',
    },
  })
  .patch('/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contacts_partial_updateParams,
    response: {
      200: 'Contact',
      400: ContactsModel.contacts_partial_updateResponse400,
      401: ContactsModel.contacts_partial_updateResponse401,
      403: ContactsModel.contacts_partial_updateResponse403,
      404: ContactsModel.contacts_partial_updateResponse404,
    },
    detail: {
      tags: ['contacts'],
      description: 'Update parts of a contact',
      operationId: 'contacts_partial_update',
    },
  })
