import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/assets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetParams,
    query: AssetsModel.getAssetQuery,
    response: { 200: t.Void(), 404: AssetsModel.getAssetResponse404 },
    detail: {
      tags: ['Assets'],
      summary: 'Get an Asset',
      description: 'Image typed files can be dynamically resized and transformed to fit any need.',
      operationId: 'getAsset',
    },
  })
