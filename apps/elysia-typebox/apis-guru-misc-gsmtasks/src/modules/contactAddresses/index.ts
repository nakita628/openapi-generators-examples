import { Elysia, t } from 'elysia'
import {
  ContactAddressSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  NestedContactSchema,
  PatchedContactAddressSchema,
} from '../../components/schemas'
import { ContactAddressesModel } from './model'

export const contactAddresses = new Elysia()
  .model({
    ContactAddress: ContactAddressSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    NestedContact: NestedContactSchema,
    PatchedContactAddress: PatchedContactAddressSchema,
  })
  .get('/contact_addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactAddressesModel.contact_addresses_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_addresses'],
      operationId: 'contact_addresses_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/contact_addresses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ContactAddressesModel.contact_addresses_createQuery,
    body: 'ContactAddress',
    response: { 201: t.Void() },
    detail: {
      tags: ['contact_addresses'],
      operationId: 'contact_addresses_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/contact_addresses/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactAddressesModel.contact_addresses_retrieveParams,
    query: ContactAddressesModel.contact_addresses_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_addresses'],
      operationId: 'contact_addresses_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/contact_addresses/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ContactAddressesModel.contact_addresses_updateParams,
    query: ContactAddressesModel.contact_addresses_updateQuery,
    body: 'ContactAddress',
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_addresses'],
      operationId: 'contact_addresses_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/contact_addresses/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ContactAddressesModel.contact_addresses_partial_updateParams,
    query: ContactAddressesModel.contact_addresses_partial_updateQuery,
    body: 'PatchedContactAddress',
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_addresses'],
      operationId: 'contact_addresses_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
