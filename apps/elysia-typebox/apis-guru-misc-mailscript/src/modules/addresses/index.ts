import { Elysia, t } from 'elysia'
import {
  AddAddressRequestSchema,
  AddKeyRequestSchema,
  AddKeyResponseSchema,
  AddressSchema,
  ErrorResponseSchema,
  GetAllAddressesResponseSchema,
  GetAllKeysResponseSchema,
  KeySchema,
  UpdateKeyRequestSchema,
} from '../../components/schemas'
import { AddressesModel } from './model'

export const addresses = new Elysia()
  .model({
    AddAddressRequest: AddAddressRequestSchema,
    AddKeyRequest: AddKeyRequestSchema,
    AddKeyResponse: AddKeyResponseSchema,
    Address: AddressSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllAddressesResponse: GetAllAddressesResponseSchema,
    GetAllKeysResponse: GetAllKeysResponseSchema,
    Key: KeySchema,
    UpdateKeyRequest: UpdateKeyRequestSchema,
  })
  .get('/addresses', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllAddressesResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: {
      tags: ['addresses'],
      summary: 'Get all addresses you have access to',
      operationId: 'getAllAddresses',
    },
  })
  .post('/addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddAddressRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: {
      tags: ['addresses'],
      summary: 'Claim a new Mailscript address',
      operationId: 'addAddress',
    },
  })
  .delete('/addresses/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.deleteAddressParams,
    response: { 204: t.Void(), 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: {
      tags: ['addresses'],
      summary: 'Delete a mailscript address',
      operationId: 'deleteAddress',
    },
  })
  .get('/addresses/:address/keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getAllKeysParams,
    response: { 200: 'GetAllKeysResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['keys'], summary: 'List address keys', operationId: 'getAllKeys' },
  })
  .post('/addresses/:address/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.addKeyParams,
    body: 'AddKeyRequest',
    response: { 201: 'AddKeyResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['keys'], summary: 'Add address key', operationId: 'addKey' },
  })
  .get('/addresses/:address/keys/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.getKeyParams,
    response: { 200: 'Key', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['keys'], summary: 'Get address key', operationId: 'getKey' },
  })
  .put('/addresses/:address/keys/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.updateKeyParams,
    body: 'UpdateKeyRequest',
    response: { 200: 'Key', 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['keys'], summary: 'Update an address key', operationId: 'updateKey' },
  })
  .delete('/addresses/:address/keys/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddressesModel.deleteKeyParams,
    response: { 204: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['keys'], summary: 'Delete address key', operationId: 'deleteKey' },
  })
