import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PosCustomBatchRequestSchema,
  PosCustomBatchRequestEntrySchema,
  PosCustomBatchResponseSchema,
  PosCustomBatchResponseEntrySchema,
  PosInventorySchema,
  PosInventoryRequestSchema,
  PosInventoryResponseSchema,
  PosListResponseSchema,
  PosSaleSchema,
  PosSaleRequestSchema,
  PosSaleResponseSchema,
  PosStoreSchema,
  PriceSchema,
} from '../../components/schemas'
import { PosModel } from './model'

export const pos = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PosCustomBatchRequest: PosCustomBatchRequestSchema,
    PosCustomBatchRequestEntry: PosCustomBatchRequestEntrySchema,
    PosCustomBatchResponse: PosCustomBatchResponseSchema,
    PosCustomBatchResponseEntry: PosCustomBatchResponseEntrySchema,
    PosInventory: PosInventorySchema,
    PosInventoryRequest: PosInventoryRequestSchema,
    PosInventoryResponse: PosInventoryResponseSchema,
    PosListResponse: PosListResponseSchema,
    PosSale: PosSaleSchema,
    PosSaleRequest: PosSaleRequestSchema,
    PosSaleResponse: PosSaleResponseSchema,
    PosStore: PosStoreSchema,
    Price: PriceSchema,
  })
  .post('/pos/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PosModel.contentPosCustombatchQuery,
    body: 'PosCustomBatchRequest',
    response: { 200: 'PosCustomBatchResponse' },
    detail: {
      tags: ['pos'],
      description: 'Batches multiple POS-related calls in a single request.',
      operationId: 'content.pos.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/pos/:targetMerchantId/inventory', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PosModel.contentPosInventoryParams,
    query: PosModel.contentPosInventoryQuery,
    body: 'PosInventoryRequest',
    response: { 200: 'PosInventoryResponse' },
    detail: {
      tags: ['pos'],
      description: 'Submit inventory for the given merchant.',
      operationId: 'content.pos.inventory',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/pos/:targetMerchantId/sale', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PosModel.contentPosSaleParams,
    query: PosModel.contentPosSaleQuery,
    body: 'PosSaleRequest',
    response: { 200: 'PosSaleResponse' },
    detail: {
      tags: ['pos'],
      description: 'Submit a sale event for the given merchant.',
      operationId: 'content.pos.sale',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/pos/:targetMerchantId/store', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PosModel.contentPosListParams,
    query: PosModel.contentPosListQuery,
    response: { 200: 'PosListResponse' },
    detail: {
      tags: ['pos'],
      description: 'Lists the stores of the target merchant.',
      operationId: 'content.pos.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/pos/:targetMerchantId/store', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PosModel.contentPosInsertParams,
    query: PosModel.contentPosInsertQuery,
    body: 'PosStore',
    response: { 200: 'PosStore' },
    detail: {
      tags: ['pos'],
      description: 'Creates a store for the given merchant.',
      operationId: 'content.pos.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/pos/:targetMerchantId/store/:storeCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PosModel.contentPosGetParams,
    query: PosModel.contentPosGetQuery,
    response: { 200: 'PosStore' },
    detail: {
      tags: ['pos'],
      description: 'Retrieves information about the given store.',
      operationId: 'content.pos.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:merchantId/pos/:targetMerchantId/store/:storeCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PosModel.contentPosDeleteParams,
    query: PosModel.contentPosDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['pos'],
      description: 'Deletes a store for the given merchant.',
      operationId: 'content.pos.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
