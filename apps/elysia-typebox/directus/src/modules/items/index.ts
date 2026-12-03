import { Elysia, t } from 'elysia'
import { ErrorSchema, MetadataSchema } from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({ Error: ErrorSchema, Metadata: MetadataSchema })
  .get('/items/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemsParams,
    query: ItemsModel.getItemsQuery,
    response: { 200: ItemsModel.getItemsResponse200, 401: ItemsModel.getItemsResponse401 },
    detail: {
      tags: ['Items'],
      summary: 'List Items',
      description: 'List the items.',
      operationId: 'getItems',
      security: [{ Auth: [] }],
    },
  })
  .post('/items/:collection', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.createItemParams,
    response: { 200: ItemsModel.createItemResponse200, 401: ItemsModel.createItemResponse401 },
    detail: {
      tags: ['Items'],
      summary: 'Create an Item',
      description: 'Create a new item.',
      operationId: 'createItem',
    },
  })
  .delete('/items/:collection', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.deleteItemsParams,
    response: { 200: t.Void(), 401: ItemsModel.deleteItemsResponse401 },
    detail: {
      tags: ['Items'],
      summary: 'Delete Multiple Items',
      description: 'Delete multiple existing items.',
      operationId: 'deleteItems',
    },
  })
  .patch('/items/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.updateItemsParams,
    query: ItemsModel.updateItemsQuery,
    response: { 200: ItemsModel.updateItemsResponse200, 401: ItemsModel.updateItemsResponse401 },
    detail: {
      tags: ['Items'],
      summary: 'Update Multiple Items',
      description: 'Update multiple items at the same time.',
      operationId: 'updateItems',
    },
  })
  .get('/items/:collection/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemParams,
    query: ItemsModel.getItemQuery,
    response: {
      200: ItemsModel.getItemResponse200,
      401: ItemsModel.getItemResponse401,
      404: ItemsModel.getItemResponse404,
    },
    detail: {
      tags: ['Items'],
      summary: 'Retrieve an Item',
      description: 'Retrieve a single item by unique identifier.',
      operationId: 'getItem',
    },
  })
  .delete('/items/:collection/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.deleteItemParams,
    response: {
      200: t.Void(),
      401: ItemsModel.deleteItemResponse401,
      404: ItemsModel.deleteItemResponse404,
    },
    detail: {
      tags: ['Items'],
      summary: 'Delete an Item',
      description: 'Delete an existing item.',
      operationId: 'deleteItem',
    },
  })
  .patch('/items/:collection/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.updateItemParams,
    query: ItemsModel.updateItemQuery,
    body: ItemsModel.updateItemBody,
    response: {
      200: ItemsModel.updateItemResponse200,
      401: ItemsModel.updateItemResponse401,
      404: ItemsModel.updateItemResponse404,
    },
    detail: {
      tags: ['Items'],
      summary: 'Update an Item',
      description: 'Update an existing item.',
      operationId: 'updateItem',
    },
  })
