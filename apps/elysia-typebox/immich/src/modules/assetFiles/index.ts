import { Elysia, t } from 'elysia'
import { AssetFileResponseDtoSchema, AssetFileTypeSchema } from '../../components/schemas'
import { AssetFilesModel } from './model'

export const assetFiles = new Elysia()
  .model({ AssetFileResponseDto: AssetFileResponseDtoSchema, AssetFileType: AssetFileTypeSchema })
  .get('/asset-files', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssetFilesModel.searchAssetFilesQuery,
    response: { 200: AssetFilesModel.searchAssetFilesResponse200 },
    detail: {
      tags: ['Asset files'],
      summary: 'Search asset files',
      description: 'Returns all matching asset files.',
      operationId: 'searchAssetFiles',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/asset-files/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetFilesModel.getAssetFileParams,
    response: { 200: 'AssetFileResponseDto' },
    detail: {
      tags: ['Asset files'],
      summary: 'Retrieve an asset file',
      description: 'Returns metadata about a specific asset file.',
      operationId: 'getAssetFile',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/asset-files/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetFilesModel.deleteAssetFileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Asset files'],
      summary: 'Delete an asset file',
      description: 'Delete a file and remove it from the database.',
      operationId: 'deleteAssetFile',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/asset-files/:id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetFilesModel.downloadAssetFileParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Asset files'],
      summary: 'Download an asset file',
      description: 'Serve the contents of a specific asset file.',
      operationId: 'downloadAssetFile',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
