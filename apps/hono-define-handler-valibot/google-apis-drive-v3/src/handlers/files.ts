import { Hono } from 'hono'
import {
  getFilesHandler,
  postFilesHandler,
  getFilesGenerateIdsHandler,
  deleteFilesTrashHandler,
  getFilesFileIdHandler,
  deleteFilesFileIdHandler,
  patchFilesFileIdHandler,
  getFilesFileIdCommentsHandler,
  postFilesFileIdCommentsHandler,
  getFilesFileIdCommentsCommentIdHandler,
  deleteFilesFileIdCommentsCommentIdHandler,
  patchFilesFileIdCommentsCommentIdHandler,
  getFilesFileIdCommentsCommentIdRepliesHandler,
  postFilesFileIdCommentsCommentIdRepliesHandler,
  getFilesFileIdCommentsCommentIdRepliesReplyIdHandler,
  deleteFilesFileIdCommentsCommentIdRepliesReplyIdHandler,
  patchFilesFileIdCommentsCommentIdRepliesReplyIdHandler,
  postFilesFileIdCopyHandler,
  getFilesFileIdExportHandler,
  getFilesFileIdListLabelsHandler,
  postFilesFileIdModifyLabelsHandler,
  getFilesFileIdPermissionsHandler,
  postFilesFileIdPermissionsHandler,
  getFilesFileIdPermissionsPermissionIdHandler,
  deleteFilesFileIdPermissionsPermissionIdHandler,
  patchFilesFileIdPermissionsPermissionIdHandler,
  getFilesFileIdRevisionsHandler,
  getFilesFileIdRevisionsRevisionIdHandler,
  deleteFilesFileIdRevisionsRevisionIdHandler,
  patchFilesFileIdRevisionsRevisionIdHandler,
  postFilesFileIdWatchHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files',
    getFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files',
    postFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/generateIds',
    getFilesGenerateIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/trash',
    deleteFilesTrashHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId',
    getFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:fileId',
    deleteFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:fileId',
    patchFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/comments',
    getFilesFileIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:fileId/comments',
    postFilesFileIdCommentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/comments/:commentId',
    getFilesFileIdCommentsCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:fileId/comments/:commentId',
    deleteFilesFileIdCommentsCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:fileId/comments/:commentId',
    patchFilesFileIdCommentsCommentIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/comments/:commentId/replies',
    getFilesFileIdCommentsCommentIdRepliesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:fileId/comments/:commentId/replies',
    postFilesFileIdCommentsCommentIdRepliesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/comments/:commentId/replies/:replyId',
    getFilesFileIdCommentsCommentIdRepliesReplyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:fileId/comments/:commentId/replies/:replyId',
    deleteFilesFileIdCommentsCommentIdRepliesReplyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:fileId/comments/:commentId/replies/:replyId',
    patchFilesFileIdCommentsCommentIdRepliesReplyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:fileId/copy',
    postFilesFileIdCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/export',
    getFilesFileIdExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/listLabels',
    getFilesFileIdListLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:fileId/modifyLabels',
    postFilesFileIdModifyLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/permissions',
    getFilesFileIdPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:fileId/permissions',
    postFilesFileIdPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/permissions/:permissionId',
    getFilesFileIdPermissionsPermissionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:fileId/permissions/:permissionId',
    deleteFilesFileIdPermissionsPermissionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:fileId/permissions/:permissionId',
    patchFilesFileIdPermissionsPermissionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/revisions',
    getFilesFileIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:fileId/revisions/:revisionId',
    getFilesFileIdRevisionsRevisionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/:fileId/revisions/:revisionId',
    deleteFilesFileIdRevisionsRevisionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:fileId/revisions/:revisionId',
    patchFilesFileIdRevisionsRevisionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/:fileId/watch',
    postFilesFileIdWatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
