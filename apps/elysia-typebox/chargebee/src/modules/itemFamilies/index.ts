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
  ItemFamilySchema,
} from '../../components/schemas'
import { ItemFamiliesModel } from './model'

export const itemFamilies = new Elysia()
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
    ItemFamily: ItemFamilySchema,
  })
  .post('/item_families/:item-family-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ItemFamiliesModel.delete_an_item_familyParams,
    headers: ItemFamiliesModel.delete_an_item_familyHeaders,
    response: {
      200: ItemFamiliesModel.delete_an_item_familyResponse200,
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
      tags: ['item_families'],
      summary: 'Delete an item family',
      description:
        'Deletes an item family, marking its `status`\nas `deleted`\n. This is not allowed if there are `active`\nitems under the item family. Once deleted, the `id`\nand `name`\nof the item family can be reused to create a new item family.\n',
      operationId: 'delete_an_item_family',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/item_families', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ItemFamiliesModel.list_item_familiesQuery,
    headers: ItemFamiliesModel.list_item_familiesHeaders,
    response: {
      200: ItemFamiliesModel.list_item_familiesResponse200,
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
      tags: ['item_families'],
      summary: 'List item families',
      description:
        'Returns a list of item families satisfying **all**\nthe conditions specified in the filter parameters below. The list is sorted by date of creation, in descending order.\n',
      operationId: 'list_item_families',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/item_families', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ItemFamiliesModel.create_an_item_familyHeaders,
    body: ItemFamiliesModel.create_an_item_familyBody,
    response: {
      200: ItemFamiliesModel.create_an_item_familyResponse200,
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
      tags: ['item_families'],
      summary: 'Create an item family',
      description: 'This endpoint creates an item family for your product line or service.\n',
      operationId: 'create_an_item_family',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/item_families/:item-family-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ItemFamiliesModel.retrieve_an_item_familyParams,
    headers: ItemFamiliesModel.retrieve_an_item_familyHeaders,
    response: {
      200: ItemFamiliesModel.retrieve_an_item_familyResponse200,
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
      tags: ['item_families'],
      summary: 'Retrieve an item family',
      description: 'This endpoint retrieves an item family based on the item family id.\n',
      operationId: 'retrieve_an_item_family',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/item_families/:item-family-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ItemFamiliesModel.update_an_item_familyParams,
    headers: ItemFamiliesModel.update_an_item_familyHeaders,
    body: ItemFamiliesModel.update_an_item_familyBody,
    response: {
      200: ItemFamiliesModel.update_an_item_familyResponse200,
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
      tags: ['item_families'],
      summary: 'Update an item family',
      description: 'This endpoint updates the name and/or description of the item family.\n',
      operationId: 'update_an_item_family',
      security: [{ BasicAuth: [] }],
    },
  })
