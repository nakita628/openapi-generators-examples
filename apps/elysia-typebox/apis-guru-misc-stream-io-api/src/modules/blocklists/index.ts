import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  BlockListSchema,
  CreateBlockListRequestSchema,
  GetBlockListResponseSchema,
  ListBlockListResponseSchema,
  ResponseSchema,
  UpdateBlockListRequestSchema,
} from '../../components/schemas'
import { BlocklistsModel } from './model'

export const blocklists = new Elysia()
  .model({
    APIError: APIErrorSchema,
    BlockList: BlockListSchema,
    CreateBlockListRequest: CreateBlockListRequestSchema,
    GetBlockListResponse: GetBlockListResponseSchema,
    ListBlockListResponse: ListBlockListResponseSchema,
    Response: ResponseSchema,
    UpdateBlockListRequest: UpdateBlockListRequestSchema,
  })
  .get('/blocklists', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListBlockListResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Moderation'],
      summary: 'List block lists',
      description: 'Returns all available block lists',
      operationId: 'ListBlockLists',
    },
  })
  .post('/blocklists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBlockListRequest',
    response: { 201: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Moderation'],
      summary: 'Create block list',
      description:
        'Creates a new application blocklist, once created the blocklist can be used by any channel type',
      operationId: 'CreateBlockList',
    },
  })
  .get('/blocklists/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlocklistsModel.GetBlockListParams,
    response: { 200: 'GetBlockListResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Moderation'],
      summary: 'Get block list',
      description: 'Returns block list by given name',
      operationId: 'GetBlockList',
    },
  })
  .put('/blocklists/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BlocklistsModel.UpdateBlockListParams,
    body: 'UpdateBlockListRequest',
    response: { 201: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Moderation'],
      summary: 'Update block list',
      description: 'Updates contents of the block list',
      operationId: 'UpdateBlockList',
    },
  })
  .delete('/blocklists/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlocklistsModel.DeleteBlockListParams,
    response: { 200: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Moderation'],
      summary: 'Delete block list',
      description: 'Deletes previously created application blocklist',
      operationId: 'DeleteBlockList',
    },
  })
