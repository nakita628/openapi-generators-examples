import { Hono } from 'hono'
import {
  getFoldersHandler,
  postFoldersHandler,
  getFoldersFolderIdHandler,
  putFoldersFolderIdHandler,
  deleteFoldersFolderIdHandler,
} from '../routes'

export const foldersHandler = new Hono()
  .get(
    '/Folders',
    getFoldersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Folders',
    postFoldersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Folders/:FolderId',
    getFoldersFolderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Folders/:FolderId',
    putFoldersFolderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Folders/:FolderId',
    deleteFoldersFolderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
