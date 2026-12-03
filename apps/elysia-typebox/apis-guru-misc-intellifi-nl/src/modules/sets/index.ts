import { Elysia } from 'elysia'
import {
  CustomSchema,
  IdReadOnlySchema,
  ItemListSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  ResponseListResourceSchema,
  SpotListSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { SetsModel } from './model'

export const sets = new Elysia()
  .model({
    Custom: CustomSchema,
    IdReadOnly: IdReadOnlySchema,
    ItemList: ItemListSchema,
    Label: LabelSchema,
    ListOfItemIds: ListOfItemIdsSchema,
    Metadata: MetadataSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    ResponseListResource: ResponseListResourceSchema,
    SpotList: SpotListSchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/sets/itemlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetsModel.getItemListsQuery,
    response: { 200: SetsModel.getItemListsResponse200 },
    detail: { tags: ['sets'], summary: 'Get all item lists', operationId: 'getItemLists' },
  })
  .post('/sets/itemlists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemList',
    response: { 201: 'ResponseDefaultResource' },
    detail: { tags: ['sets'], summary: 'Create item list', operationId: 'addItemList' },
  })
  .get('/sets/itemlists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.getItemListByIdParams,
    response: { 200: 'ItemList' },
    detail: { tags: ['sets'], summary: 'Get item list', operationId: 'getItemListById' },
  })
  .put('/sets/itemlists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetsModel.updateItemListParams,
    body: 'ItemList',
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['sets'], summary: 'Update existing item list', operationId: 'updateItemList' },
  })
  .delete('/sets/itemlists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.deleteItemSetParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['sets'], summary: 'Delete item list', operationId: 'deleteItemSet' },
  })
  .get('/sets/itemlists/:id/ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.getItemListIdsByIdParams,
    response: { 200: 'ListOfItemIds' },
    detail: {
      tags: ['sets'],
      summary: 'Get item ids for this list',
      operationId: 'getItemListIdsById',
    },
  })
  .post('/sets/itemlists/:id/ids', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetsModel.addItemIdsListParams,
    body: 'ListOfItemIds',
    response: { 200: 'ResponseListResource' },
    detail: {
      tags: ['sets'],
      summary: 'Add items to an existing list',
      operationId: 'addItemIdsList',
    },
  })
  .delete('/sets/itemlists/:id/ids/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.deleteItemIdFromItemListParams,
    response: { 200: 'ResponseListResource' },
    detail: {
      tags: ['sets'],
      summary: 'Delete item from list',
      operationId: 'deleteItemIdFromItemList',
    },
  })
  .get('/sets/spotlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetsModel.getSpotListsQuery,
    response: { 200: SetsModel.getSpotListsResponse200 },
    detail: { tags: ['sets'], summary: 'Get all spot lists', operationId: 'getSpotLists' },
  })
  .post('/sets/spotlists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemList',
    response: { 201: 'ResponseDefaultResource' },
    detail: { tags: ['sets'], summary: 'Create spot list', operationId: 'addSpotList' },
  })
  .get('/sets/spotlists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.getSpotListByIdParams,
    response: { 200: 'SpotList' },
    detail: {
      tags: ['sets'],
      summary: 'Info for a specific spot list',
      operationId: 'getSpotListById',
    },
  })
  .put('/sets/spotlists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetsModel.updateSpotListParams,
    body: 'SpotList',
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['sets'], summary: 'Update existing spot list', operationId: 'updateSpotList' },
  })
  .delete('/sets/spotlists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.deleteSpotListParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['sets'], summary: 'Delete spot list', operationId: 'deleteSpotList' },
  })
  .get('/sets/spotlists/:id/ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.getSpotListIdsByIdParams,
    response: { 200: 'ListOfItemIds' },
    detail: {
      tags: ['sets'],
      summary: 'Get spot ids for this list',
      operationId: 'getSpotListIdsById',
    },
  })
  .post('/sets/spotlists/:id/ids', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SetsModel.addItemIdsSpotListParams,
    body: 'ListOfItemIds',
    response: { 200: 'ResponseListResource' },
    detail: {
      tags: ['sets'],
      summary: 'Add spots to an existing list',
      operationId: 'addItemIdsSpotList',
    },
  })
  .delete('/sets/spotlists/:id/ids/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.deleteItemIdFromSpotListParams,
    response: { 200: 'ResponseListResource' },
    detail: {
      tags: ['sets'],
      summary: 'Delete spot from list',
      operationId: 'deleteItemIdFromSpotList',
    },
  })
