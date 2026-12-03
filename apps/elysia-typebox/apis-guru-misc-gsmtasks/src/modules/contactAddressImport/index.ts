import { Elysia, t } from 'elysia'
import {
  ContactAddressBackgroundImportSchema,
  TasksBackgroundImportStateEnumSchema,
} from '../../components/schemas'
import { ContactAddressImportModel } from './model'

export const contactAddressImport = new Elysia()
  .model({
    ContactAddressBackgroundImport: ContactAddressBackgroundImportSchema,
    TasksBackgroundImportStateEnum: TasksBackgroundImportStateEnumSchema,
  })
  .get('/contact_address_import', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactAddressImportModel.contact_address_import_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_address_import'],
      operationId: 'contact_address_import_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/contact_address_import', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ContactAddressImportModel.contact_address_import_createQuery,
    body: 'ContactAddressBackgroundImport',
    response: { 201: t.Void() },
    detail: {
      tags: ['contact_address_import'],
      operationId: 'contact_address_import_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/contact_address_import/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactAddressImportModel.contact_address_import_retrieveParams,
    query: ContactAddressImportModel.contact_address_import_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_address_import'],
      operationId: 'contact_address_import_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
