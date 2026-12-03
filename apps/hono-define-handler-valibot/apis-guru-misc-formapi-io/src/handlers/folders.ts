import { Hono } from 'hono'
import {
  getFoldersIndexHandler,
  postFoldersIndexHandler,
  deleteFoldersFolderIdHandler,
  postFoldersFolderIdMoveHandler,
  postFoldersFolderIdRenameHandler,
} from '../routes'

export const foldersHandler = new Hono()
  .get(
    '/folders/',
    getFoldersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/',
    postFoldersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folders/:folder_id',
    deleteFoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/:folder_id/move',
    postFoldersFolderIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folders/:folder_id/rename',
    postFoldersFolderIdRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
