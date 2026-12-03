import { Elysia, t } from 'elysia'
import { FileEntitySchema, PreviewEntitySchema } from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
  .model({ FileEntity: FileEntitySchema, PreviewEntity: PreviewEntitySchema })
  .get('/folders/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.FolderListForPathParams,
    query: FoldersModel.FolderListForPathQuery,
    response: {
      200: FoldersModel.FolderListForPathResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['folders'],
      summary: 'List Folders by path',
      description: 'List Folders by path',
      operationId: 'FolderListForPath',
    },
  })
  .post('/folders/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.PostFoldersPathParams,
    body: FoldersModel.PostFoldersPathBody,
    response: {
      201: 'FileEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['folders'],
      summary: 'Create folder',
      description: 'Create folder',
      operationId: 'PostFoldersPath',
    },
  })
