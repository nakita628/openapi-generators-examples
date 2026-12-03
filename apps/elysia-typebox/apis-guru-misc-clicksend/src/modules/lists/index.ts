import { Elysia, t } from 'elysia'
import { ListsModel } from './model'

export const lists = new Elysia()
  .get('/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Get all Contact Lists',
      operationId: 'Get all Contact Lists',
    },
  })
  .post('/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ListsModel.CreateANewContactListBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Create a new contact list',
      operationId: 'Create a new contact list',
      security: [{ basic: [] }],
    },
  })
  .put('/lists/:from_list_id/contacts/:contact_id/:to_list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.TransferAContactParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Transfer a Contact',
      description: 'Transfers a specific contact to another list.',
      operationId: 'Transfer a Contact',
    },
  })
  .get('/lists/:from_list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetASpecificContactListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Get a specific contact list',
      operationId: 'Get a specific contact list',
    },
  })
  .put('/lists/:from_list_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.UpdateASpecificContactListParams,
    body: ListsModel.UpdateASpecificContactListBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Update a specific contact list',
      operationId: 'Update a specific contact list',
      security: [{ basic: [] }],
    },
  })
  .delete('/lists/:from_list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.DeleteASpecificContactListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Delete a specific contact list',
      operationId: 'Delete a specific contact list',
    },
  })
  .get('/lists/:from_list_id/contacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetAllContactsInAListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Get all Contacts in a List',
      operationId: 'Get all Contacts in a List',
    },
  })
  .post('/lists/:from_list_id/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.CreateANewContactParams,
    body: ListsModel.CreateANewContactBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Create a new contact',
      description:
        'Note that the fields `phone_number`, `fax_number` and email` are all optional; however at least one of them must be specified, otherwise the API call will fail.',
      operationId: 'Create a new contact',
      security: [{ basic: [] }],
    },
  })
  .get('/lists/:from_list_id/contacts/:contact_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetASpecificContactParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Get a specific contact',
      operationId: 'Get a specific contact',
    },
  })
  .put('/lists/:from_list_id/contacts/:contact_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.UpdateASpecificContactParams,
    body: ListsModel.UpdateASpecificContactBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Update a specific contact',
      operationId: 'Update a specific contact',
      security: [{ basic: [] }],
    },
  })
  .delete('/lists/:from_list_id/contacts/:contact_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.DeleteASpecificContactParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete a specific contact',
      operationId: 'Delete a specific contact',
    },
  })
  .get('/lists/:from_list_id/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.ExportContactsListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Export Contacts List',
      operationId: 'Export Contacts List',
    },
  })
  .post('/lists/:from_list_id/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.ImportContactsToListParams,
    body: ListsModel.ImportContactsToListBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Import Contacts to List',
      operationId: 'Import Contacts to List',
    },
  })
  .post('/lists/:from_list_id/import-csv-preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.ShowCSVImportFilePreviewParams,
    body: ListsModel.ShowCSVImportFilePreviewBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Show CSV Import File Preview',
      description: 'Show first row of the csv import file.',
      operationId: 'Show CSV Import File Preview',
    },
  })
  .get('/lists/:from_list_id/import-fields', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetListOfAcceptableImportFieldsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Get List of Acceptable Import Fields',
      operationId: 'Get List of Acceptable Import Fields',
    },
  })
  .put('/lists/:from_list_id/remove-duplicates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.RemoveDuplicateContactsParams,
    body: ListsModel.RemoveDuplicateContactsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contact Lists'],
      summary: 'Remove Duplicate Contacts',
      operationId: 'Remove Duplicate Contacts',
    },
  })
  .put('/lists/:from_list_id/remove-opted-out-contacts/:opt_out_list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.RemoveOptedOutContactsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Remove Opted Out Contacts',
      operationId: 'Remove Opted Out Contacts',
    },
  })
