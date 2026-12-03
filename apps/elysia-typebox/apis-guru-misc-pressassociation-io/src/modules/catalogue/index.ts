import { Elysia } from 'elysia'
import { CatalogueModel } from './model'

export const catalogue = new Elysia()
  .get('/catalogue', () => { throw new Error('Not implemented') }, {
    response: { 200: CatalogueModel.listCataloguesResponse200 },
    detail: {
      tags: ['Catalogue'],
      summary: 'Catalogue Collection',
      description: 'Return a collection of Catalogues.',
      operationId: 'listCatalogues',
      security: [{ apikey: [] }],
    },
  })
  .get('/catalogue/:catalogueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogueModel.getCatalogueParams,
    response: { 200: CatalogueModel.getCatalogueResponse200 },
    detail: {
      tags: ['Catalogue'],
      summary: 'Catalogue Detail',
      description: 'Return the content of the selected catalogue.',
      operationId: 'getCatalogue',
      security: [{ apikey: [] }],
    },
  })
  .get('/catalogue/:catalogueId/asset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatalogueModel.getCatalogueAssetParams,
    query: CatalogueModel.getCatalogueAssetQuery,
    response: { 200: CatalogueModel.getCatalogueAssetResponse200 },
    detail: {
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Collection',
      description: 'Return the content of the selected catalogue.',
      operationId: 'getCatalogueAsset',
      security: [{ apikey: [] }],
    },
  })
  .get('/catalogue/:catalogueId/asset/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogueModel.getCatalogueAssetDetailParams,
    response: { 200: CatalogueModel.getCatalogueAssetDetailResponse200 },
    detail: {
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Detail',
      description: 'Return the content of the selected catalogue asset.',
      operationId: 'getCatalogueAssetDetail',
      security: [{ apikey: [] }],
    },
  })
