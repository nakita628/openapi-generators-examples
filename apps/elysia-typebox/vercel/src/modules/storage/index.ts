import { Elysia, t } from 'elysia'
import { StorageModel } from './model'

export const storage = new Elysia()
  .get('/storage/stores/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StorageModel.getStorageStoresByIdParams,
    query: StorageModel.getStorageStoresByIdQuery,
    response: {
      200: StorageModel.getStorageStoresByIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: { tags: ['storage'], summary: 'Get a store', operationId: 'getStorageStoresById' },
  })
  .post('/storage/stores/blob', ({ body }) => { throw new Error('Not implemented') }, {
    body: StorageModel.createStorageStoresBlobBody,
    response: {
      200: StorageModel.createStorageStoresBlobResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['storage'],
      summary: 'Create a Blob store',
      operationId: 'createStorageStoresBlob',
    },
  })
  .delete('/storage/stores/blob/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageModel.deleteStorageStoresBlobByIdParams,
    response: {
      200: StorageModel.deleteStorageStoresBlobByIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['storage'],
      summary: 'Delete a Blob store',
      operationId: 'deleteStorageStoresBlobById',
    },
  })
