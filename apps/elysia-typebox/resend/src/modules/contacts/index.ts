import { Elysia } from 'elysia'
import {
  AddContactToSegmentResponseSuccessSchema,
  ContactImportSchema,
  ContactImportCountsSchema,
  CreateContactImportResponseSuccessSchema,
  CreateContactOptionsSchema,
  CreateContactResponseSuccessSchema,
  GetContactImportResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  GetContactTopicsResponseSuccessSchema,
  ListContactImportsResponseSuccessSchema,
  ListContactSegmentsResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  RemoveContactFromSegmentResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  UpdateContactOptionsSchema,
  UpdateContactResponseSuccessSchema,
  UpdateContactTopicsOptionsSchema,
  UpdateContactTopicsResponseSuccessSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    AddContactToSegmentResponseSuccess: AddContactToSegmentResponseSuccessSchema,
    ContactImport: ContactImportSchema,
    ContactImportCounts: ContactImportCountsSchema,
    CreateContactImportResponseSuccess: CreateContactImportResponseSuccessSchema,
    CreateContactOptions: CreateContactOptionsSchema,
    CreateContactResponseSuccess: CreateContactResponseSuccessSchema,
    GetContactImportResponseSuccess: GetContactImportResponseSuccessSchema,
    GetContactResponseSuccess: GetContactResponseSuccessSchema,
    GetContactTopicsResponseSuccess: GetContactTopicsResponseSuccessSchema,
    ListContactImportsResponseSuccess: ListContactImportsResponseSuccessSchema,
    ListContactSegmentsResponseSuccess: ListContactSegmentsResponseSuccessSchema,
    ListContactsResponseSuccess: ListContactsResponseSuccessSchema,
    RemoveContactFromSegmentResponseSuccess: RemoveContactFromSegmentResponseSuccessSchema,
    RemoveContactResponseSuccess: RemoveContactResponseSuccessSchema,
    UpdateContactOptions: UpdateContactOptionsSchema,
    UpdateContactResponseSuccess: UpdateContactResponseSuccessSchema,
    UpdateContactTopicsOptions: UpdateContactTopicsOptionsSchema,
    UpdateContactTopicsResponseSuccess: UpdateContactTopicsResponseSuccessSchema,
  })
  .get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.contactsListQuery,
    response: { 200: 'ListContactsResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Retrieve a list of contacts',
      operationId: 'contacts/list',
    },
  })
  .post('/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateContactOptions',
    response: { 201: 'CreateContactResponseSuccess' },
    detail: { tags: ['Contacts'], summary: 'Create a new contact', operationId: 'contacts/create' },
  })
  .get('/contacts/imports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.contactsListImportsQuery,
    response: { 200: 'ListContactImportsResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Retrieve a list of contact imports',
      operationId: 'contacts/list-imports',
    },
  })
  .post('/contacts/imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.contactsCreateImportBody,
    response: { 201: 'CreateContactImportResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Create a contact import',
      operationId: 'contacts/create-import',
    },
  })
  .get('/contacts/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsGetImportParams,
    response: { 200: 'GetContactImportResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Retrieve a single contact import',
      operationId: 'contacts/get-import',
    },
  })
  .get('/contacts/:contact_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsGetParams,
    response: { 200: 'GetContactResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Retrieve a single contact by ID or email',
      operationId: 'contacts/get',
    },
  })
  .delete('/contacts/:contact_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsRemoveParams,
    response: { 200: 'RemoveContactResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Remove an existing contact by ID or email',
      operationId: 'contacts/remove',
    },
  })
  .patch('/contacts/:contact_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsUpdateParams,
    body: 'UpdateContactOptions',
    response: { 200: 'UpdateContactResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Update a single contact by ID or email',
      operationId: 'contacts/update',
    },
  })
  .get('/contacts/:contact_id/segments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsListSegmentsParams,
    query: ContactsModel.contactsListSegmentsQuery,
    response: { 200: 'ListContactSegmentsResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Retrieve a list of segments for a contact',
      operationId: 'contacts/list-segments',
    },
  })
  .post('/contacts/:contact_id/segments/:segment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsAddSegmentParams,
    response: { 200: 'AddContactToSegmentResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Add a contact to a segment',
      operationId: 'contacts/add-segment',
    },
  })
  .delete('/contacts/:contact_id/segments/:segment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsRemoveSegmentParams,
    response: { 200: 'RemoveContactFromSegmentResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Remove a contact from a segment',
      operationId: 'contacts/remove-segment',
    },
  })
  .get('/contacts/:contact_id/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsListTopicsParams,
    query: ContactsModel.contactsListTopicsQuery,
    response: { 200: 'GetContactTopicsResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Retrieve topics for a contact',
      operationId: 'contacts/list-topics',
    },
  })
  .patch('/contacts/:contact_id/topics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.contactsUpdateTopicsParams,
    body: 'UpdateContactTopicsOptions',
    response: { 200: 'UpdateContactTopicsResponseSuccess' },
    detail: {
      tags: ['Contacts'],
      summary: 'Update topics for a contact',
      operationId: 'contacts/update-topics',
    },
  })
