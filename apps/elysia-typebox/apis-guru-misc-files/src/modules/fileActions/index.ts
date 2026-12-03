import { Elysia, t } from 'elysia'
import {
  FileActionEntitySchema,
  FileEntitySchema,
  FileUploadPartEntitySchema,
  PreviewEntitySchema,
} from '../../components/schemas'
import { FileActionsModel } from './model'

export const fileActions = new Elysia()
  .model({
    FileActionEntity: FileActionEntitySchema,
    FileEntity: FileEntitySchema,
    FileUploadPartEntity: FileUploadPartEntitySchema,
    PreviewEntity: PreviewEntitySchema,
  })
  .post('/file_actions/begin_upload/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FileActionsModel.FileActionBeginUploadParams,
    body: FileActionsModel.FileActionBeginUploadBody,
    response: {
      200: FileActionsModel.FileActionBeginUploadResponse200,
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
      tags: ['file_actions'],
      summary: 'Begin file upload',
      description: 'Begin file upload',
      operationId: 'FileActionBeginUpload',
    },
  })
  .post('/file_actions/copy/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FileActionsModel.FileActionCopyParams,
    body: FileActionsModel.FileActionCopyBody,
    response: {
      201: 'FileActionEntity',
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
      tags: ['file_actions'],
      summary: 'Copy file/folder',
      description: 'Copy file/folder',
      operationId: 'FileActionCopy',
    },
  })
  .get('/file_actions/metadata/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FileActionsModel.FileActionFindParams,
    query: FileActionsModel.FileActionFindQuery,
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
      tags: ['file_actions'],
      summary: 'Find file/folder by path',
      description: 'Find file/folder by path',
      operationId: 'FileActionFind',
    },
  })
  .post('/file_actions/move/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FileActionsModel.FileActionMoveParams,
    body: FileActionsModel.FileActionMoveBody,
    response: {
      201: 'FileActionEntity',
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
      tags: ['file_actions'],
      summary: 'Move file/folder',
      description: 'Move file/folder',
      operationId: 'FileActionMove',
    },
  })
