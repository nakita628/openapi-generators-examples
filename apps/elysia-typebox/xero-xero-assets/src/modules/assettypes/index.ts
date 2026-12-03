import { Elysia, t } from 'elysia'
import { AssetTypeSchema, BookDepreciationSettingSchema } from '../../components/schemas'
import { AssettypesModel } from './model'

export const assettypes = new Elysia()
  .model({ AssetType: AssetTypeSchema, BookDepreciationSetting: BookDepreciationSettingSchema })
  .get('/AssetTypes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AssettypesModel.getAssetTypesHeaders,
    response: { 200: AssettypesModel.getAssetTypesResponse200, 400: t.Void() },
    detail: {
      tags: ['Asset'],
      summary: 'searches fixed asset types',
      description:
        'By passing in the appropriate options, you can search for available fixed asset types in the system',
      operationId: 'getAssetTypes',
      security: [{ OAuth2: ['assets', 'assets.read'] }],
    },
  })
  .post('/AssetTypes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssettypesModel.createAssetTypeHeaders,
    body: 'AssetType',
    response: { 200: 'AssetType', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Asset'],
      summary: 'adds a fixed asset type',
      description: 'Adds an fixed asset type to the system',
      operationId: 'createAssetType',
      security: [{ OAuth2: ['assets'] }],
    },
  })
