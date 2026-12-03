import { Elysia } from 'elysia'
import { AssetModel } from './model'

export const asset = new Elysia()
  .get('/asset', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssetModel.listAssetsQuery,
    response: { 200: AssetModel.listAssetsResponse200 },
    detail: {
      tags: ['Asset'],
      summary: 'Asset Collection',
      description: 'Return a collection of Assets.',
      operationId: 'listAssets',
      security: [{ apikey: [] }],
    },
  })
  .get('/asset/:assetId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetModel.getAssetParams,
    query: AssetModel.getAssetQuery,
    response: { 200: AssetModel.getAssetResponse200 },
    detail: {
      tags: ['Asset'],
      summary: 'Asset Detail',
      description: 'Return the content of the selected asset.',
      operationId: 'getAsset',
      security: [{ apikey: [] }],
    },
  })
  .get('/asset/:assetId/contributor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetModel.getAssetContributorsParams,
    query: AssetModel.getAssetContributorsQuery,
    response: { 200: AssetModel.getAssetContributorsResponse200 },
    detail: {
      tags: ['Asset'],
      summary: 'Asset Contributors',
      description: 'Return the contributors of the selected asset.',
      operationId: 'getAssetContributors',
      security: [{ apikey: [] }],
    },
  })
