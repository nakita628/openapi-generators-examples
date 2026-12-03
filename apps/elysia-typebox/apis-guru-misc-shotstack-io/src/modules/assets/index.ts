import { Elysia, t } from 'elysia'
import {
  AssetRenderResponseSchema,
  AssetResponseSchema,
  AssetResponseAttributesSchema,
  AssetResponseDataSchema,
} from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({
    AssetRenderResponse: AssetRenderResponseSchema,
    AssetResponse: AssetResponseSchema,
    AssetResponseAttributes: AssetResponseAttributesSchema,
    AssetResponseData: AssetResponseDataSchema,
  })
  .get('/assets/render/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetByRenderIdParams,
    response: { 200: 'AssetRenderResponse' },
    detail: {
      tags: ['Serve'],
      summary: 'Get Asset by Render ID',
      description:
        'A render may generate more than one file, such as a video, thumbnail and poster image. When the assets are created the only known id is the render id returned by the original [render request](#render-video), status  request or webhook. This endpoint lets you look up one or more assets by the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
      operationId: 'getAssetByRenderId',
      security: [{ DeveloperKey: [] }],
    },
  })
  .get('/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetParams,
    response: { 200: 'AssetResponse' },
    detail: {
      tags: ['Serve'],
      summary: 'Get Asset',
      description:
        'The Serve API is used to interact with, and delete hosted assets including videos, images, audio files,  thumbnails and poster images. Use this endpoint to fetch an asset by asset id. Note that an asset id is unique for each asset and different from the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
      operationId: 'getAsset',
      security: [{ DeveloperKey: [] }],
    },
  })
  .delete('/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.deleteAssetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Serve'],
      summary: 'Delete Asset',
      description:
        'Delete an asset by its asset id. If a render creates multiple assets, such as thumbnail and poster images, each asset must be deleted individually by the asset id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
      operationId: 'deleteAsset',
      security: [{ DeveloperKey: [] }],
    },
  })
