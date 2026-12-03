import { Elysia, t } from 'elysia'
import {
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ItemSchema,
  ItemsSchema,
  PurchaseSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    Item: ItemSchema,
    Items: ItemsSchema,
    Purchase: PurchaseSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.getItemsQuery,
    headers: ItemsModel.getItemsHeaders,
    response: { 200: 'Items' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves items',
      operationId: 'getItems',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .put('/Items', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.createItemsQuery,
    headers: ItemsModel.createItemsHeaders,
    body: 'Items',
    response: { 200: 'Items', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more items',
      operationId: 'createItems',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .post('/Items', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.updateOrCreateItemsQuery,
    headers: ItemsModel.updateOrCreateItemsHeaders,
    body: 'Items',
    response: { 200: 'Items', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more items',
      operationId: 'updateOrCreateItems',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .get('/Items/:ItemID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemParams,
    query: ItemsModel.getItemQuery,
    headers: ItemsModel.getItemHeaders,
    response: { 200: 'Items' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific item using a unique item Id',
      operationId: 'getItem',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .post('/Items/:ItemID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.updateItemParams,
    query: ItemsModel.updateItemQuery,
    headers: ItemsModel.updateItemHeaders,
    body: 'Items',
    response: { 200: 'Items', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific item',
      operationId: 'updateItem',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .delete('/Items/:ItemID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.deleteItemParams,
    headers: ItemsModel.deleteItemHeaders,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a specific item',
      operationId: 'deleteItem',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .get('/Items/:ItemID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemHistoryParams,
    headers: ItemsModel.getItemHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific item',
      operationId: 'getItemHistory',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .put('/Items/:ItemID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.createItemHistoryParams,
    headers: ItemsModel.createItemHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific item',
      operationId: 'createItemHistory',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
