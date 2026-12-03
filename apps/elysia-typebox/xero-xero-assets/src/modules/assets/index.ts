import { Elysia, t } from 'elysia'
import {
  AssetSchema,
  AssetStatusSchema,
  AssetsSchema,
  BookDepreciationDetailSchema,
  BookDepreciationSettingSchema,
  PaginationSchema,
} from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({
    Asset: AssetSchema,
    AssetStatus: AssetStatusSchema,
    Assets: AssetsSchema,
    BookDepreciationDetail: BookDepreciationDetailSchema,
    BookDepreciationSetting: BookDepreciationSettingSchema,
    Pagination: PaginationSchema,
  })
  .get('/Assets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.getAssetsQuery,
    headers: AssetsModel.getAssetsHeaders,
    response: { 200: 'Assets', 400: t.Void() },
    detail: {
      tags: ['Asset'],
      summary: 'searches fixed asset',
      description:
        'By passing in the appropriate options, you can search for available fixed asset in the system',
      operationId: 'getAssets',
      security: [{ OAuth2: ['assets', 'assets.read'] }],
    },
  })
  .post('/Assets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssetsModel.createAssetHeaders,
    body: 'Asset',
    response: { 200: 'Asset', 400: t.Void() },
    detail: {
      tags: ['Asset'],
      summary: 'adds a fixed asset',
      description: 'Adds an asset to the system',
      operationId: 'createAsset',
      security: [{ OAuth2: ['assets'] }],
    },
  })
  .get('/Assets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetByIdParams,
    headers: AssetsModel.getAssetByIdHeaders,
    response: { 200: 'Asset', 400: t.Void() },
    detail: {
      tags: ['Asset'],
      summary: 'Retrieves fixed asset by id',
      description:
        'By passing in the appropriate asset id, you can search for\na specific fixed asset in the system\n',
      operationId: 'getAssetById',
      security: [{ OAuth2: ['assets', 'assets.read'] }],
    },
  })
