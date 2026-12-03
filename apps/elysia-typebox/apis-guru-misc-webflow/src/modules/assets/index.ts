import { Elysia } from 'elysia'
import {
  AssetSchema,
  AssetsSchema,
  EmptySchema,
  ErrorSchema,
  PatchAssetIdSchema,
  PostAssetsSchema,
} from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({
    Asset: AssetSchema,
    Assets: AssetsSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchAssetId: PatchAssetIdSchema,
    PostAssets: PostAssetsSchema,
  })
  .get('/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.getAssetsQuery,
    response: {
      200: 'Assets',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getAssets',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:read'] }],
    },
  })
  .post('/assets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssetsModel.postAssetsHeaders,
    body: 'PostAssets',
    response: {
      200: 'Asset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postAssets',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:write'] }],
    },
  })
  .options('/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsAssets' },
  })
  .get('/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetsByAssetIdParams,
    response: {
      200: 'Asset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getAssetsByAssetId',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:read'] }],
    },
  })
  .delete('/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.deleteAssetsByAssetIdParams,
    response: {
      200: 'Asset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteAssetsByAssetId',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:read'] }],
    },
  })
  .options('/assets/:assetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.optionsAssetsByAssetIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsAssetsByAssetId' },
  })
  .patch('/assets/:assetId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.patchAssetsByAssetIdParams,
    headers: AssetsModel.patchAssetsByAssetIdHeaders,
    body: 'PatchAssetId',
    response: {
      200: 'Asset',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchAssetsByAssetId',
      security: [{ OAuth2: ['api.lucidtech.ai/assets:write'] }],
    },
  })
