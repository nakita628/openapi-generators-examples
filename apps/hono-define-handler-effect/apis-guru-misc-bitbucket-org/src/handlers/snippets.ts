import { Hono } from 'hono'
import {
  getSnippetsHandler,
  postSnippetsHandler,
  getSnippetsWorkspaceHandler,
  postSnippetsWorkspaceHandler,
  getSnippetsWorkspaceEncodedIdHandler,
  putSnippetsWorkspaceEncodedIdHandler,
  deleteSnippetsWorkspaceEncodedIdHandler,
  getSnippetsWorkspaceEncodedIdCommentsHandler,
  postSnippetsWorkspaceEncodedIdCommentsHandler,
  getSnippetsWorkspaceEncodedIdCommentsCommentIdHandler,
  putSnippetsWorkspaceEncodedIdCommentsCommentIdHandler,
  deleteSnippetsWorkspaceEncodedIdCommentsCommentIdHandler,
  getSnippetsWorkspaceEncodedIdCommitsHandler,
  getSnippetsWorkspaceEncodedIdCommitsRevisionHandler,
  getSnippetsWorkspaceEncodedIdFilesPathHandler,
  getSnippetsWorkspaceEncodedIdWatchHandler,
  putSnippetsWorkspaceEncodedIdWatchHandler,
  deleteSnippetsWorkspaceEncodedIdWatchHandler,
  getSnippetsWorkspaceEncodedIdWatchersHandler,
  getSnippetsWorkspaceEncodedIdNodeIdHandler,
  putSnippetsWorkspaceEncodedIdNodeIdHandler,
  deleteSnippetsWorkspaceEncodedIdNodeIdHandler,
  getSnippetsWorkspaceEncodedIdNodeIdFilesPathHandler,
  getSnippetsWorkspaceEncodedIdRevisionDiffHandler,
  getSnippetsWorkspaceEncodedIdRevisionPatchHandler,
} from '../routes'

export const snippetsHandler = new Hono()
  .get(
    '/snippets',
    getSnippetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snippets',
    postSnippetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace',
    getSnippetsWorkspaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snippets/:workspace',
    postSnippetsWorkspaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id',
    getSnippetsWorkspaceEncodedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/snippets/:workspace/:encoded_id',
    putSnippetsWorkspaceEncodedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snippets/:workspace/:encoded_id',
    deleteSnippetsWorkspaceEncodedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments',
    getSnippetsWorkspaceEncodedIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snippets/:workspace/:encoded_id/comments',
    postSnippetsWorkspaceEncodedIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    getSnippetsWorkspaceEncodedIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    putSnippetsWorkspaceEncodedIdCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    deleteSnippetsWorkspaceEncodedIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits',
    getSnippetsWorkspaceEncodedIdCommitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits/:revision',
    getSnippetsWorkspaceEncodedIdCommitsRevisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/files/:path',
    getSnippetsWorkspaceEncodedIdFilesPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/watch',
    getSnippetsWorkspaceEncodedIdWatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/snippets/:workspace/:encoded_id/watch',
    putSnippetsWorkspaceEncodedIdWatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snippets/:workspace/:encoded_id/watch',
    deleteSnippetsWorkspaceEncodedIdWatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/watchers',
    getSnippetsWorkspaceEncodedIdWatchersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id',
    getSnippetsWorkspaceEncodedIdNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/snippets/:workspace/:encoded_id/:node_id',
    putSnippetsWorkspaceEncodedIdNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snippets/:workspace/:encoded_id/:node_id',
    deleteSnippetsWorkspaceEncodedIdNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id/files/:path',
    getSnippetsWorkspaceEncodedIdNodeIdFilesPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/diff',
    getSnippetsWorkspaceEncodedIdRevisionDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/patch',
    getSnippetsWorkspaceEncodedIdRevisionPatchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
