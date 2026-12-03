import { Elysia, t } from 'elysia'
import { FileCommentEntitySchema, FileCommentReactionEntitySchema } from '../../components/schemas'
import { FileCommentsModel } from './model'

export const fileComments = new Elysia()
  .model({
    FileCommentEntity: FileCommentEntitySchema,
    FileCommentReactionEntity: FileCommentReactionEntitySchema,
  })
  .post('/file_comments', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileCommentsModel.PostFileCommentsBody,
    response: {
      201: 'FileCommentEntity',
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
      tags: ['file_comments'],
      summary: 'Create File Comment',
      description: 'Create File Comment',
      operationId: 'PostFileComments',
    },
  })
  .get('/file_comments/files/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FileCommentsModel.FileCommentListForPathParams,
    query: FileCommentsModel.FileCommentListForPathQuery,
    response: {
      200: FileCommentsModel.FileCommentListForPathResponse200,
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
      tags: ['file_comments'],
      summary: 'List File Comments by path',
      description: 'List File Comments by path',
      operationId: 'FileCommentListForPath',
    },
  })
  .delete('/file_comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileCommentsModel.DeleteFileCommentsIdParams,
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
      tags: ['file_comments'],
      summary: 'Delete File Comment',
      description: 'Delete File Comment',
      operationId: 'DeleteFileCommentsId',
    },
  })
  .patch('/file_comments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FileCommentsModel.PatchFileCommentsIdParams,
    body: FileCommentsModel.PatchFileCommentsIdBody,
    response: {
      200: 'FileCommentEntity',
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
      tags: ['file_comments'],
      summary: 'Update File Comment',
      description: 'Update File Comment',
      operationId: 'PatchFileCommentsId',
    },
  })
