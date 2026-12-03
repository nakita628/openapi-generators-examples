import { Elysia, t } from 'elysia'
import { FileEntitySchema, PreviewEntitySchema } from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({ FileEntity: FileEntitySchema, PreviewEntity: PreviewEntitySchema })
  .get('/files/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.FileDownloadParams,
    query: FilesModel.FileDownloadQuery,
    response: {
      200: 'FileEntity',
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
      tags: ['files'],
      summary: 'Download file',
      description: 'Download file',
      operationId: 'FileDownload',
    },
  })
  .post('/files/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.PostFilesPathParams,
    body: FilesModel.PostFilesPathBody,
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
      tags: ['files'],
      summary: 'Upload file',
      description: 'Upload file',
      operationId: 'PostFilesPath',
    },
  })
  .delete('/files/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.DeleteFilesPathParams,
    query: FilesModel.DeleteFilesPathQuery,
    response: {
      204: t.Void(),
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
      tags: ['files'],
      summary: 'Delete file/folder',
      description: 'Delete file/folder',
      operationId: 'DeleteFilesPath',
    },
  })
  .patch('/files/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.PatchFilesPathParams,
    body: FilesModel.PatchFilesPathBody,
    response: {
      200: 'FileEntity',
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
      tags: ['files'],
      summary: 'Update file/folder metadata',
      description: 'Update file/folder metadata',
      operationId: 'PatchFilesPath',
    },
  })
