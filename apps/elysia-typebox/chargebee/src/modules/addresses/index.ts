import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  AddressSchema,
} from '../../components/schemas'
import { AddressesModel } from './model'

export const addresses = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Address: AddressSchema,
  })
  .get('/addresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AddressesModel.retrieve_an_addressQuery,
    headers: AddressesModel.retrieve_an_addressHeaders,
    response: {
      200: AddressesModel.retrieve_an_addressResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieves an address resource for a subscription and the specified label.\n',
      operationId: 'retrieve_an_address',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/addresses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AddressesModel.update_an_addressHeaders,
    body: AddressesModel.update_an_addressBody,
    response: {
      200: AddressesModel.update_an_addressResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['addresses'],
      summary: 'Update an address',
      description:
        'Adds or replaces the address for a subscription. If an address is already present for the specified label, it will be replaced otherwise new address is added with that label.\n',
      operationId: 'update_an_address',
      security: [{ BasicAuth: [] }],
    },
  })
