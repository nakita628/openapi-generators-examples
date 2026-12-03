import { Elysia, t } from 'elysia'
import { SignedAssetUrlSchema, UploadedAssetSchema } from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({ SignedAssetUrl: SignedAssetUrlSchema, UploadedAsset: UploadedAssetSchema })
  .post('/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: AssetsModel.uploadAssetBody,
    response: { 200: 'UploadedAsset', 401: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Upload a new asset',
      description:
        'Upload a binary file as a new asset. The uploaded asset can then be attached to a bookmark via the POST /bookmarks/{bookmarkId}/assets endpoint.',
      operationId: 'uploadAsset',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Get a single asset',
      description:
        "Download an asset's binary content. The response Content-Type header is set based on the asset's MIME type.",
      operationId: 'getAsset',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/assets/:assetId/signed-url', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetSignedUrlParams,
    response: { 200: 'SignedAssetUrl', 401: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Get a signed asset URL',
      description:
        'Generate a temporary signed URL that can be used to download an asset without sending an API key.',
      operationId: 'getAssetSignedUrl',
      security: [{ bearerAuth: [] }],
    },
  })
